#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Простой HTTP сервер для портфолио футболиста
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

PORT = 8005
DIRECTORY = "portfolio"

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def do_GET(self):
        if self.path == '/en' or self.path == '/en/' or self.path == '/english':
            # Перенаправляем на английскую версию
            self.path = '/index-en.html'
        
        super().do_GET()
    
    def end_headers(self):
        # Добавляем заголовки для поддержки CORS и правильной кодировки
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

if __name__ == "__main__":
    # Проверяем, существует ли папка portfolio
    if not os.path.exists(DIRECTORY):
        print(f"❌ Папка '{DIRECTORY}' не найдена!")
        print("Убедитесь, что вы запускаете сервер из корневой папки проекта.")
        exit(1)
    
    # Проверяем наличие index.html
    index_path = os.path.join(DIRECTORY, "index.html")
    if not os.path.exists(index_path):
        print(f"❌ Файл '{index_path}' не найден!")
        exit(1)
    
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print(f"🚀 Сервер портфолио запущен!")
        print(f"📂 Папка: {os.path.abspath(DIRECTORY)}")
        print(f"🌐 URL: http://localhost:{PORT}")
        print(f"📄 Русская версия: http://localhost:{PORT}/index.html")
        print(f"🇺🇸 English version: http://localhost:{PORT}/en")
        print()
        print("💡 Для остановки нажмите Ctrl+C")
        print("🔄 Для перезагрузки страницы в браузере нажмите F5")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Сервер остановлен")