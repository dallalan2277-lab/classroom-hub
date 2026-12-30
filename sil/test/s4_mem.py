"""2차시 활동을 여러 바퀴 드나들며 기억이 쌓이는지 봐요(1분쯤). 재는 법과 기준은 s3_mem.py와 같아요.

돌리기: python sil/test/serve.py 8796 을 띄운 뒤 python sil/test/s4_mem.py --base http://localhost:8796 [--laps 4]
"""
import sys
import s3_mem as M

M.STOPS = ['fill', 'fill/0', 'fill/1', 'seam', 'seam/0', 'canon', 'canon/0', 'canon/1', 'send2/0']

if __name__ == '__main__':
    sys.exit(M.main())
