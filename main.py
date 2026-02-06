from fastapi import FastAPI
from pydantic import BaseModel
from youtube_transcript_api import YouTubeTranscriptApi, TranscriptsDisabled

from langchain_ollama import ChatOllama, OllamaEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from langchain_core.prompts import PromptTemplate
import asyncio
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

embedding_model = OllamaEmbeddings(model="nomic-embed-text")
llm = ChatOllama(model="gemma2:2b", temperature=0.0)

class QueryRequest(BaseModel):
    video_id: str
    question: str

def fetch_transcript(video_id):
    try:
        transcript = YouTubeTranscriptApi()
        transcript = transcript.fetch(video_id=video_id, languages=['en','hi'])
        print(transcript)
        final_text = " ".join((t.text for t in transcript.snippets))
        print(final_text)
        return final_text
    except:
        return None
        
@app.post("/ask")
def ask_video_question(data: QueryRequest):
    transcript = fetch_transcript(data.video_id)
    # print(transcript)

    if not transcript:
        return {"error": "Transcript not available"}

    splitter = RecursiveCharacterTextSplitter(chunk_size=512, chunk_overlap=50)
    chunks = splitter.create_documents([transcript])

    vector_store = Chroma.from_documents(chunks, embedding_model)
    retriever = vector_store.similarity_search(data.question, k=3)

    context = "\n".join([doc.page_content for doc in retriever])

    prompt = PromptTemplate(
        template="""
        You are a helpful assistant.
        Answer based ONLY on this video transcript.

        Context:
        {context}

        Question:
        {question}
        """
    )

    final_prompt = prompt.format(context=context, question=data.question)
    answer = llm.invoke(final_prompt)
    print(answer)
    return {"answer": answer.content}

if __name__=='__main__':
    uvicorn.run(app, host='0.0.0.0',port=8080)