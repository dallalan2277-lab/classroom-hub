@echo off
setlocal
chcp 65001 >nul
title 결 - 세 판 미리 보기
python -I -B -X utf8 "%~dp0test\open_three.py"
if errorlevel 1 pause
