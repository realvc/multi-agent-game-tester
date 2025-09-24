from fastapi import FastAPI
 
app = FastAPI()
 
@app.get("/")
def root():
    return {"message": "Multi-Agent Game Tester Backend Running"}
