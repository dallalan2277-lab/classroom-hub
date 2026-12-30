"""3, 4차시 활동을 여러 바퀴 드나들며 기억이 쌓이는지 봐요(차시마다 1분쯤). 재는 법과 기준은 s3_mem.py와 같아요.

돌리기: python sil/test/serve.py 8810 을 띄운 뒤 python sil/test/s5_mem.py --lesson 3 --base http://localhost:8810 [--laps 4]
"""
import sys
import s3_mem as M

STOPS = {'3': ['marks', 'marks/0', 'marks/1', 'mine/0', 'friend', 'friend/0', 'fugue/0', 'fugue/1', 'fugue/2', 'send3/0'], '4': ['spring', 'spring/0', 'tutti', 'tutti/0', 'tutti/1', 'four/0', 'unheard', 'unheard/0', 'send4/0']}

if __name__ == '__main__':
    n = '3'
    if '--lesson' in sys.argv: i = sys.argv.index('--lesson'); n = sys.argv[i + 1]; del sys.argv[i:i + 2]
    M.STOPS = STOPS[n]; sys.exit(M.main())
