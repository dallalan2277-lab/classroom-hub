// 손이 없는 무대(튜닝기만 여는 화면). hands.js와 같은 이름의 빈 함수들이다. build.cjs가 head.js를 묶을 때만 쓴다.
const none = () => ({ holder: { visible: false } });
const pose = {};
export function createHands() {
  return { hand: none(), rhand: none(), strokes: [], targetsFor: () => pose, clonePose: () => pose, lerpPose: () => pose, poseHand() {}, poseRight() {}, strumSlot() {}, strumStop() {}, load: async () => {} };
}
