import { p as propsFactory, v as getCurrentInstance } from './server.mjs';

const makeComponentProps = propsFactory({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  }
}, "component");
function useRender(render) {
  const vm = getCurrentInstance("useRender");
  vm.render = render;
}
const makeTagProps = propsFactory({
  tag: {
    type: [String, Object, Function],
    default: "div"
  }
}, "tag");

export { makeComponentProps as a, makeTagProps as m, useRender as u };
//# sourceMappingURL=tag-Bu6quDOl.mjs.map
