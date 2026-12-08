import asyncio
import json
from typing import List
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(tags=["WebSocket Telematics"])

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass

manager = ConnectionManager()

@router.websocket("/ws/telematics")
def websocket_telematics(websocket: WebSocket):
    # Synchronous websocket endpoint wrapper using asyncio loop
    loop = asyncio.get_event_loop()
    loop.create_task(handle_ws_client(websocket))

async def handle_ws_client(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        # Initial greeting payload
        await websocket.send_json({
            "type": "CONNECTED",
            "message": "Connected to NE Logistics Telematics & Risk Stream"
        })
        while True:
            data = await websocket.receive_text()
            try:
                msg = json.loads(data)
                # Broadcast back to all clients
                await manager.broadcast(msg)
            except Exception:
                pass
    except WebSocketDisconnect:
        manager.disconnect(websocket)
