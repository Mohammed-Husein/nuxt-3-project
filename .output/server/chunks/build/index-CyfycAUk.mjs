import { mergeProps, withCtx, createTextVNode, createVNode, unref, toDisplayString, createBlock, openBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { useCartsStore } from './cart-CG24D08U.mjs';
import { storeToRefs } from 'pinia';
import { u as useSEO, b as VBtn, V as VRow, a as VCol } from './useSEO-CJ9B283W.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { V as VContainer } from './VContainer-DBeWnHWk.mjs';
import { V as VIcon } from './intersectionObserver-Br5mJc1D.mjs';
import { V as VCard, b as VCardText, a as VImg, c as VCardTitle } from './VCard-Cr3EsIP3.mjs';
import { V as VChip } from './VChip-DsRI7Y5D.mjs';
import { V as VDivider } from './VDivider-IzdGCdYh.mjs';
import './tag-Bu6quDOl.mjs';
import './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import 'vue-sonner';
import './dimensions-B-UACVTw.mjs';
import './VProgressCircular-Ct07rmmo.mjs';
import './index-S2ogJ3MK.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const cartStore = useCartsStore();
    const { cartList, cartCount, totalPrice } = storeToRefs(cartStore);
    const { updateQuantity, removeFromCart, clearCart } = cartStore;
    useSEO({
      title: "Carts - Developer Test",
      description: "Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!"
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-6" }, _attrs))} data-v-55d1d4a5>`);
      _push(ssrRenderComponent(VContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="d-flex align-center justify-space-between mb-5" data-v-55d1d4a5${_scopeId}><h1 class="text-3xl md:text-4xl font-bold mb-8" data-v-55d1d4a5${_scopeId}>Shopping Cart</h1>`);
            _push2(ssrRenderComponent(VBtn, {
              icon: "",
              color: "black",
              variant: "outlined",
              onClick: ($event) => _ctx.$router.back()
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(VIcon, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`mdi-play-circle-outline`);
                      } else {
                        return [
                          createTextVNode("mdi-play-circle-outline")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(VIcon, null, {
                      default: withCtx(() => [
                        createTextVNode("mdi-play-circle-outline")
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
            if (unref(cartList).length > 0) {
              _push2(ssrRenderComponent(VRow, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      md: "8"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<!--[-->`);
                          ssrRenderList(unref(cartList), (item) => {
                            _push4(ssrRenderComponent(VCard, {
                              key: item.id,
                              class: "mb-4"
                            }, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(ssrRenderComponent(VCardText, null, {
                                    default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                      if (_push6) {
                                        _push6(ssrRenderComponent(VRow, { align: "center" }, {
                                          default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                            if (_push7) {
                                              _push7(ssrRenderComponent(VCol, {
                                                cols: "3",
                                                sm: "2"
                                              }, {
                                                default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                  if (_push8) {
                                                    _push8(ssrRenderComponent(VImg, {
                                                      src: item.image,
                                                      "aspect-ratio": "1",
                                                      cover: ""
                                                    }, null, _parent8, _scopeId7));
                                                  } else {
                                                    return [
                                                      createVNode(VImg, {
                                                        src: item.image,
                                                        "aspect-ratio": "1",
                                                        cover: ""
                                                      }, null, 8, ["src"])
                                                    ];
                                                  }
                                                }),
                                                _: 2
                                              }, _parent7, _scopeId6));
                                              _push7(ssrRenderComponent(VCol, {
                                                cols: "9",
                                                sm: "4"
                                              }, {
                                                default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                  if (_push8) {
                                                    _push8(`<h3 class="text-subtitle-1 font-weight-bold mb-1" data-v-55d1d4a5${_scopeId7}>${ssrInterpolate(item.title)}</h3>`);
                                                    _push8(ssrRenderComponent(VChip, {
                                                      size: "small",
                                                      variant: "outlined"
                                                    }, {
                                                      default: withCtx((_8, _push9, _parent9, _scopeId8) => {
                                                        if (_push9) {
                                                          _push9(`${ssrInterpolate(item.category)}`);
                                                        } else {
                                                          return [
                                                            createTextVNode(toDisplayString(item.category), 1)
                                                          ];
                                                        }
                                                      }),
                                                      _: 2
                                                    }, _parent8, _scopeId7));
                                                  } else {
                                                    return [
                                                      createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                                      createVNode(VChip, {
                                                        size: "small",
                                                        variant: "outlined"
                                                      }, {
                                                        default: withCtx(() => [
                                                          createTextVNode(toDisplayString(item.category), 1)
                                                        ]),
                                                        _: 2
                                                      }, 1024)
                                                    ];
                                                  }
                                                }),
                                                _: 2
                                              }, _parent7, _scopeId6));
                                              _push7(ssrRenderComponent(VCol, {
                                                cols: "6",
                                                sm: "3"
                                              }, {
                                                default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                  if (_push8) {
                                                    _push8(`<div class="d-flex align-center gap-2" data-v-55d1d4a5${_scopeId7}>`);
                                                    _push8(ssrRenderComponent(VBtn, {
                                                      icon: "mdi-minus",
                                                      size: "small",
                                                      variant: "outlined",
                                                      onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                      disabled: item.quantity <= 1
                                                    }, null, _parent8, _scopeId7));
                                                    _push8(`<span class="text-h6 mx-2" data-v-55d1d4a5${_scopeId7}>${ssrInterpolate(item.quantity)}</span>`);
                                                    _push8(ssrRenderComponent(VBtn, {
                                                      icon: "mdi-plus",
                                                      size: "small",
                                                      variant: "outlined",
                                                      onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                    }, null, _parent8, _scopeId7));
                                                    _push8(`</div>`);
                                                  } else {
                                                    return [
                                                      createVNode("div", { class: "d-flex align-center gap-2" }, [
                                                        createVNode(VBtn, {
                                                          icon: "mdi-minus",
                                                          size: "small",
                                                          variant: "outlined",
                                                          onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                          disabled: item.quantity <= 1
                                                        }, null, 8, ["onClick", "disabled"]),
                                                        createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                                        createVNode(VBtn, {
                                                          icon: "mdi-plus",
                                                          size: "small",
                                                          variant: "outlined",
                                                          onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                        }, null, 8, ["onClick"])
                                                      ])
                                                    ];
                                                  }
                                                }),
                                                _: 2
                                              }, _parent7, _scopeId6));
                                              _push7(ssrRenderComponent(VCol, {
                                                cols: "4",
                                                sm: "2"
                                              }, {
                                                default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                  if (_push8) {
                                                    _push8(`<div class="text-h6 font-weight-bold" data-v-55d1d4a5${_scopeId7}>AED ${ssrInterpolate((item.price * item.quantity).toFixed(2))}</div>`);
                                                  } else {
                                                    return [
                                                      createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                                    ];
                                                  }
                                                }),
                                                _: 2
                                              }, _parent7, _scopeId6));
                                              _push7(ssrRenderComponent(VCol, {
                                                cols: "2",
                                                sm: "1"
                                              }, {
                                                default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                  if (_push8) {
                                                    _push8(ssrRenderComponent(VBtn, {
                                                      icon: "mdi-delete",
                                                      color: "error",
                                                      variant: "text",
                                                      onClick: ($event) => unref(removeFromCart)(item.productId)
                                                    }, null, _parent8, _scopeId7));
                                                  } else {
                                                    return [
                                                      createVNode(VBtn, {
                                                        icon: "mdi-delete",
                                                        color: "error",
                                                        variant: "text",
                                                        onClick: ($event) => unref(removeFromCart)(item.productId)
                                                      }, null, 8, ["onClick"])
                                                    ];
                                                  }
                                                }),
                                                _: 2
                                              }, _parent7, _scopeId6));
                                            } else {
                                              return [
                                                createVNode(VCol, {
                                                  cols: "3",
                                                  sm: "2"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(VImg, {
                                                      src: item.image,
                                                      "aspect-ratio": "1",
                                                      cover: ""
                                                    }, null, 8, ["src"])
                                                  ]),
                                                  _: 2
                                                }, 1024),
                                                createVNode(VCol, {
                                                  cols: "9",
                                                  sm: "4"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                                    createVNode(VChip, {
                                                      size: "small",
                                                      variant: "outlined"
                                                    }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(toDisplayString(item.category), 1)
                                                      ]),
                                                      _: 2
                                                    }, 1024)
                                                  ]),
                                                  _: 2
                                                }, 1024),
                                                createVNode(VCol, {
                                                  cols: "6",
                                                  sm: "3"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode("div", { class: "d-flex align-center gap-2" }, [
                                                      createVNode(VBtn, {
                                                        icon: "mdi-minus",
                                                        size: "small",
                                                        variant: "outlined",
                                                        onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                        disabled: item.quantity <= 1
                                                      }, null, 8, ["onClick", "disabled"]),
                                                      createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                                      createVNode(VBtn, {
                                                        icon: "mdi-plus",
                                                        size: "small",
                                                        variant: "outlined",
                                                        onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                      }, null, 8, ["onClick"])
                                                    ])
                                                  ]),
                                                  _: 2
                                                }, 1024),
                                                createVNode(VCol, {
                                                  cols: "4",
                                                  sm: "2"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                                  ]),
                                                  _: 2
                                                }, 1024),
                                                createVNode(VCol, {
                                                  cols: "2",
                                                  sm: "1"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(VBtn, {
                                                      icon: "mdi-delete",
                                                      color: "error",
                                                      variant: "text",
                                                      onClick: ($event) => unref(removeFromCart)(item.productId)
                                                    }, null, 8, ["onClick"])
                                                  ]),
                                                  _: 2
                                                }, 1024)
                                              ];
                                            }
                                          }),
                                          _: 2
                                        }, _parent6, _scopeId5));
                                      } else {
                                        return [
                                          createVNode(VRow, { align: "center" }, {
                                            default: withCtx(() => [
                                              createVNode(VCol, {
                                                cols: "3",
                                                sm: "2"
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode(VImg, {
                                                    src: item.image,
                                                    "aspect-ratio": "1",
                                                    cover: ""
                                                  }, null, 8, ["src"])
                                                ]),
                                                _: 2
                                              }, 1024),
                                              createVNode(VCol, {
                                                cols: "9",
                                                sm: "4"
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                                  createVNode(VChip, {
                                                    size: "small",
                                                    variant: "outlined"
                                                  }, {
                                                    default: withCtx(() => [
                                                      createTextVNode(toDisplayString(item.category), 1)
                                                    ]),
                                                    _: 2
                                                  }, 1024)
                                                ]),
                                                _: 2
                                              }, 1024),
                                              createVNode(VCol, {
                                                cols: "6",
                                                sm: "3"
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode("div", { class: "d-flex align-center gap-2" }, [
                                                    createVNode(VBtn, {
                                                      icon: "mdi-minus",
                                                      size: "small",
                                                      variant: "outlined",
                                                      onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                      disabled: item.quantity <= 1
                                                    }, null, 8, ["onClick", "disabled"]),
                                                    createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                                    createVNode(VBtn, {
                                                      icon: "mdi-plus",
                                                      size: "small",
                                                      variant: "outlined",
                                                      onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                    }, null, 8, ["onClick"])
                                                  ])
                                                ]),
                                                _: 2
                                              }, 1024),
                                              createVNode(VCol, {
                                                cols: "4",
                                                sm: "2"
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                                ]),
                                                _: 2
                                              }, 1024),
                                              createVNode(VCol, {
                                                cols: "2",
                                                sm: "1"
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode(VBtn, {
                                                    icon: "mdi-delete",
                                                    color: "error",
                                                    variant: "text",
                                                    onClick: ($event) => unref(removeFromCart)(item.productId)
                                                  }, null, 8, ["onClick"])
                                                ]),
                                                _: 2
                                              }, 1024)
                                            ]),
                                            _: 2
                                          }, 1024)
                                        ];
                                      }
                                    }),
                                    _: 2
                                  }, _parent5, _scopeId4));
                                } else {
                                  return [
                                    createVNode(VCardText, null, {
                                      default: withCtx(() => [
                                        createVNode(VRow, { align: "center" }, {
                                          default: withCtx(() => [
                                            createVNode(VCol, {
                                              cols: "3",
                                              sm: "2"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode(VImg, {
                                                  src: item.image,
                                                  "aspect-ratio": "1",
                                                  cover: ""
                                                }, null, 8, ["src"])
                                              ]),
                                              _: 2
                                            }, 1024),
                                            createVNode(VCol, {
                                              cols: "9",
                                              sm: "4"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                                createVNode(VChip, {
                                                  size: "small",
                                                  variant: "outlined"
                                                }, {
                                                  default: withCtx(() => [
                                                    createTextVNode(toDisplayString(item.category), 1)
                                                  ]),
                                                  _: 2
                                                }, 1024)
                                              ]),
                                              _: 2
                                            }, 1024),
                                            createVNode(VCol, {
                                              cols: "6",
                                              sm: "3"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode("div", { class: "d-flex align-center gap-2" }, [
                                                  createVNode(VBtn, {
                                                    icon: "mdi-minus",
                                                    size: "small",
                                                    variant: "outlined",
                                                    onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                    disabled: item.quantity <= 1
                                                  }, null, 8, ["onClick", "disabled"]),
                                                  createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                                  createVNode(VBtn, {
                                                    icon: "mdi-plus",
                                                    size: "small",
                                                    variant: "outlined",
                                                    onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                  }, null, 8, ["onClick"])
                                                ])
                                              ]),
                                              _: 2
                                            }, 1024),
                                            createVNode(VCol, {
                                              cols: "4",
                                              sm: "2"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                              ]),
                                              _: 2
                                            }, 1024),
                                            createVNode(VCol, {
                                              cols: "2",
                                              sm: "1"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode(VBtn, {
                                                  icon: "mdi-delete",
                                                  color: "error",
                                                  variant: "text",
                                                  onClick: ($event) => unref(removeFromCart)(item.productId)
                                                }, null, 8, ["onClick"])
                                              ]),
                                              _: 2
                                            }, 1024)
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          });
                          _push4(`<!--]-->`);
                        } else {
                          return [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(cartList), (item) => {
                              return openBlock(), createBlock(VCard, {
                                key: item.id,
                                class: "mb-4"
                              }, {
                                default: withCtx(() => [
                                  createVNode(VCardText, null, {
                                    default: withCtx(() => [
                                      createVNode(VRow, { align: "center" }, {
                                        default: withCtx(() => [
                                          createVNode(VCol, {
                                            cols: "3",
                                            sm: "2"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(VImg, {
                                                src: item.image,
                                                "aspect-ratio": "1",
                                                cover: ""
                                              }, null, 8, ["src"])
                                            ]),
                                            _: 2
                                          }, 1024),
                                          createVNode(VCol, {
                                            cols: "9",
                                            sm: "4"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                              createVNode(VChip, {
                                                size: "small",
                                                variant: "outlined"
                                              }, {
                                                default: withCtx(() => [
                                                  createTextVNode(toDisplayString(item.category), 1)
                                                ]),
                                                _: 2
                                              }, 1024)
                                            ]),
                                            _: 2
                                          }, 1024),
                                          createVNode(VCol, {
                                            cols: "6",
                                            sm: "3"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode("div", { class: "d-flex align-center gap-2" }, [
                                                createVNode(VBtn, {
                                                  icon: "mdi-minus",
                                                  size: "small",
                                                  variant: "outlined",
                                                  onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                  disabled: item.quantity <= 1
                                                }, null, 8, ["onClick", "disabled"]),
                                                createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                                createVNode(VBtn, {
                                                  icon: "mdi-plus",
                                                  size: "small",
                                                  variant: "outlined",
                                                  onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                                }, null, 8, ["onClick"])
                                              ])
                                            ]),
                                            _: 2
                                          }, 1024),
                                          createVNode(VCol, {
                                            cols: "4",
                                            sm: "2"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                            ]),
                                            _: 2
                                          }, 1024),
                                          createVNode(VCol, {
                                            cols: "2",
                                            sm: "1"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(VBtn, {
                                                icon: "mdi-delete",
                                                color: "error",
                                                variant: "text",
                                                onClick: ($event) => unref(removeFromCart)(item.productId)
                                              }, null, 8, ["onClick"])
                                            ]),
                                            _: 2
                                          }, 1024)
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      md: "4"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VCard, { class: "sticky-top" }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(VCardTitle, { class: "text-h5 font-weight-bold" }, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`Order Summary`);
                                    } else {
                                      return [
                                        createTextVNode("Order Summary")
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                                _push5(ssrRenderComponent(VCardText, null, {
                                  default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`<div class="d-flex justify-space-between mb-2" data-v-55d1d4a5${_scopeId5}><span data-v-55d1d4a5${_scopeId5}>Items (${ssrInterpolate(unref(cartCount))})</span><span data-v-55d1d4a5${_scopeId5}>AED ${ssrInterpolate(unref(totalPrice).toFixed(2))}</span></div>`);
                                      _push6(ssrRenderComponent(VDivider, { class: "my-4" }, null, _parent6, _scopeId5));
                                      _push6(`<div class="d-flex justify-space-between text-h6 font-weight-bold mb-4" data-v-55d1d4a5${_scopeId5}><span data-v-55d1d4a5${_scopeId5}>Total</span><span data-v-55d1d4a5${_scopeId5}>AED ${ssrInterpolate(unref(totalPrice).toFixed(2))}</span></div>`);
                                      _push6(ssrRenderComponent(VBtn, {
                                        color: "black",
                                        size: "large",
                                        block: "",
                                        class: "mb-2"
                                      }, {
                                        default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                          if (_push7) {
                                            _push7(` Checkout `);
                                          } else {
                                            return [
                                              createTextVNode(" Checkout ")
                                            ];
                                          }
                                        }),
                                        _: 1
                                      }, _parent6, _scopeId5));
                                      _push6(ssrRenderComponent(VBtn, {
                                        variant: "outlined",
                                        size: "large",
                                        block: "",
                                        onClick: unref(clearCart)
                                      }, {
                                        default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                          if (_push7) {
                                            _push7(` Clear Cart `);
                                          } else {
                                            return [
                                              createTextVNode(" Clear Cart ")
                                            ];
                                          }
                                        }),
                                        _: 1
                                      }, _parent6, _scopeId5));
                                    } else {
                                      return [
                                        createVNode("div", { class: "d-flex justify-space-between mb-2" }, [
                                          createVNode("span", null, "Items (" + toDisplayString(unref(cartCount)) + ")", 1),
                                          createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                        ]),
                                        createVNode(VDivider, { class: "my-4" }),
                                        createVNode("div", { class: "d-flex justify-space-between text-h6 font-weight-bold mb-4" }, [
                                          createVNode("span", null, "Total"),
                                          createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                        ]),
                                        createVNode(VBtn, {
                                          color: "black",
                                          size: "large",
                                          block: "",
                                          class: "mb-2"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(" Checkout ")
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(VBtn, {
                                          variant: "outlined",
                                          size: "large",
                                          block: "",
                                          onClick: unref(clearCart)
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(" Clear Cart ")
                                          ]),
                                          _: 1
                                        }, 8, ["onClick"])
                                      ];
                                    }
                                  }),
                                  _: 1
                                }, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(VCardTitle, { class: "text-h5 font-weight-bold" }, {
                                    default: withCtx(() => [
                                      createTextVNode("Order Summary")
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(VCardText, null, {
                                    default: withCtx(() => [
                                      createVNode("div", { class: "d-flex justify-space-between mb-2" }, [
                                        createVNode("span", null, "Items (" + toDisplayString(unref(cartCount)) + ")", 1),
                                        createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                      ]),
                                      createVNode(VDivider, { class: "my-4" }),
                                      createVNode("div", { class: "d-flex justify-space-between text-h6 font-weight-bold mb-4" }, [
                                        createVNode("span", null, "Total"),
                                        createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                      ]),
                                      createVNode(VBtn, {
                                        color: "black",
                                        size: "large",
                                        block: "",
                                        class: "mb-2"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(" Checkout ")
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(VBtn, {
                                        variant: "outlined",
                                        size: "large",
                                        block: "",
                                        onClick: unref(clearCart)
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(" Clear Cart ")
                                        ]),
                                        _: 1
                                      }, 8, ["onClick"])
                                    ]),
                                    _: 1
                                  })
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VCard, { class: "sticky-top" }, {
                              default: withCtx(() => [
                                createVNode(VCardTitle, { class: "text-h5 font-weight-bold" }, {
                                  default: withCtx(() => [
                                    createTextVNode("Order Summary")
                                  ]),
                                  _: 1
                                }),
                                createVNode(VCardText, null, {
                                  default: withCtx(() => [
                                    createVNode("div", { class: "d-flex justify-space-between mb-2" }, [
                                      createVNode("span", null, "Items (" + toDisplayString(unref(cartCount)) + ")", 1),
                                      createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                    ]),
                                    createVNode(VDivider, { class: "my-4" }),
                                    createVNode("div", { class: "d-flex justify-space-between text-h6 font-weight-bold mb-4" }, [
                                      createVNode("span", null, "Total"),
                                      createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                    ]),
                                    createVNode(VBtn, {
                                      color: "black",
                                      size: "large",
                                      block: "",
                                      class: "mb-2"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(" Checkout ")
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(VBtn, {
                                      variant: "outlined",
                                      size: "large",
                                      block: "",
                                      onClick: unref(clearCart)
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(" Clear Cart ")
                                      ]),
                                      _: 1
                                    }, 8, ["onClick"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(VCol, {
                        cols: "12",
                        md: "8"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(cartList), (item) => {
                            return openBlock(), createBlock(VCard, {
                              key: item.id,
                              class: "mb-4"
                            }, {
                              default: withCtx(() => [
                                createVNode(VCardText, null, {
                                  default: withCtx(() => [
                                    createVNode(VRow, { align: "center" }, {
                                      default: withCtx(() => [
                                        createVNode(VCol, {
                                          cols: "3",
                                          sm: "2"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(VImg, {
                                              src: item.image,
                                              "aspect-ratio": "1",
                                              cover: ""
                                            }, null, 8, ["src"])
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(VCol, {
                                          cols: "9",
                                          sm: "4"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                            createVNode(VChip, {
                                              size: "small",
                                              variant: "outlined"
                                            }, {
                                              default: withCtx(() => [
                                                createTextVNode(toDisplayString(item.category), 1)
                                              ]),
                                              _: 2
                                            }, 1024)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(VCol, {
                                          cols: "6",
                                          sm: "3"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode("div", { class: "d-flex align-center gap-2" }, [
                                              createVNode(VBtn, {
                                                icon: "mdi-minus",
                                                size: "small",
                                                variant: "outlined",
                                                onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                                disabled: item.quantity <= 1
                                              }, null, 8, ["onClick", "disabled"]),
                                              createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                              createVNode(VBtn, {
                                                icon: "mdi-plus",
                                                size: "small",
                                                variant: "outlined",
                                                onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                              }, null, 8, ["onClick"])
                                            ])
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(VCol, {
                                          cols: "4",
                                          sm: "2"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(VCol, {
                                          cols: "2",
                                          sm: "1"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(VBtn, {
                                              icon: "mdi-delete",
                                              color: "error",
                                              variant: "text",
                                              onClick: ($event) => unref(removeFromCart)(item.productId)
                                            }, null, 8, ["onClick"])
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createVNode(VCol, {
                        cols: "12",
                        md: "4"
                      }, {
                        default: withCtx(() => [
                          createVNode(VCard, { class: "sticky-top" }, {
                            default: withCtx(() => [
                              createVNode(VCardTitle, { class: "text-h5 font-weight-bold" }, {
                                default: withCtx(() => [
                                  createTextVNode("Order Summary")
                                ]),
                                _: 1
                              }),
                              createVNode(VCardText, null, {
                                default: withCtx(() => [
                                  createVNode("div", { class: "d-flex justify-space-between mb-2" }, [
                                    createVNode("span", null, "Items (" + toDisplayString(unref(cartCount)) + ")", 1),
                                    createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                  ]),
                                  createVNode(VDivider, { class: "my-4" }),
                                  createVNode("div", { class: "d-flex justify-space-between text-h6 font-weight-bold mb-4" }, [
                                    createVNode("span", null, "Total"),
                                    createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                                  ]),
                                  createVNode(VBtn, {
                                    color: "black",
                                    size: "large",
                                    block: "",
                                    class: "mb-2"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(" Checkout ")
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(VBtn, {
                                    variant: "outlined",
                                    size: "large",
                                    block: "",
                                    onClick: unref(clearCart)
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(" Clear Cart ")
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(VRow, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      class: "text-center py-16"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VIcon, {
                            size: "100",
                            color: "grey-lighten-1"
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`mdi-cart-outline`);
                              } else {
                                return [
                                  createTextVNode("mdi-cart-outline")
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(`<h2 class="text-h4 mt-4 mb-2" data-v-55d1d4a5${_scopeId3}>Your cart is empty</h2><p class="text-grey mb-6" data-v-55d1d4a5${_scopeId3}>Add some products to get started</p>`);
                          _push4(ssrRenderComponent(VBtn, {
                            color: "black",
                            size: "large",
                            to: "/"
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`Continue Shopping`);
                              } else {
                                return [
                                  createTextVNode("Continue Shopping")
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VIcon, {
                              size: "100",
                              color: "grey-lighten-1"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("mdi-cart-outline")
                              ]),
                              _: 1
                            }),
                            createVNode("h2", { class: "text-h4 mt-4 mb-2" }, "Your cart is empty"),
                            createVNode("p", { class: "text-grey mb-6" }, "Add some products to get started"),
                            createVNode(VBtn, {
                              color: "black",
                              size: "large",
                              to: "/"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("Continue Shopping")
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(VCol, {
                        cols: "12",
                        class: "text-center py-16"
                      }, {
                        default: withCtx(() => [
                          createVNode(VIcon, {
                            size: "100",
                            color: "grey-lighten-1"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("mdi-cart-outline")
                            ]),
                            _: 1
                          }),
                          createVNode("h2", { class: "text-h4 mt-4 mb-2" }, "Your cart is empty"),
                          createVNode("p", { class: "text-grey mb-6" }, "Add some products to get started"),
                          createVNode(VBtn, {
                            color: "black",
                            size: "large",
                            to: "/"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("Continue Shopping")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            }
          } else {
            return [
              createVNode("div", { class: "d-flex align-center justify-space-between mb-5" }, [
                createVNode("h1", { class: "text-3xl md:text-4xl font-bold mb-8" }, "Shopping Cart"),
                createVNode(VBtn, {
                  icon: "",
                  color: "black",
                  variant: "outlined",
                  onClick: ($event) => _ctx.$router.back()
                }, {
                  default: withCtx(() => [
                    createVNode(VIcon, null, {
                      default: withCtx(() => [
                        createTextVNode("mdi-play-circle-outline")
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              unref(cartList).length > 0 ? (openBlock(), createBlock(VRow, { key: 0 }, {
                default: withCtx(() => [
                  createVNode(VCol, {
                    cols: "12",
                    md: "8"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(cartList), (item) => {
                        return openBlock(), createBlock(VCard, {
                          key: item.id,
                          class: "mb-4"
                        }, {
                          default: withCtx(() => [
                            createVNode(VCardText, null, {
                              default: withCtx(() => [
                                createVNode(VRow, { align: "center" }, {
                                  default: withCtx(() => [
                                    createVNode(VCol, {
                                      cols: "3",
                                      sm: "2"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(VImg, {
                                          src: item.image,
                                          "aspect-ratio": "1",
                                          cover: ""
                                        }, null, 8, ["src"])
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(VCol, {
                                      cols: "9",
                                      sm: "4"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("h3", { class: "text-subtitle-1 font-weight-bold mb-1" }, toDisplayString(item.title), 1),
                                        createVNode(VChip, {
                                          size: "small",
                                          variant: "outlined"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(item.category), 1)
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(VCol, {
                                      cols: "6",
                                      sm: "3"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", { class: "d-flex align-center gap-2" }, [
                                          createVNode(VBtn, {
                                            icon: "mdi-minus",
                                            size: "small",
                                            variant: "outlined",
                                            onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity - 1),
                                            disabled: item.quantity <= 1
                                          }, null, 8, ["onClick", "disabled"]),
                                          createVNode("span", { class: "text-h6 mx-2" }, toDisplayString(item.quantity), 1),
                                          createVNode(VBtn, {
                                            icon: "mdi-plus",
                                            size: "small",
                                            variant: "outlined",
                                            onClick: ($event) => unref(updateQuantity)(item.productId, item.quantity + 1)
                                          }, null, 8, ["onClick"])
                                        ])
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(VCol, {
                                      cols: "4",
                                      sm: "2"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString((item.price * item.quantity).toFixed(2)), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(VCol, {
                                      cols: "2",
                                      sm: "1"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(VBtn, {
                                          icon: "mdi-delete",
                                          color: "error",
                                          variant: "text",
                                          onClick: ($event) => unref(removeFromCart)(item.productId)
                                        }, null, 8, ["onClick"])
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ]),
                    _: 1
                  }),
                  createVNode(VCol, {
                    cols: "12",
                    md: "4"
                  }, {
                    default: withCtx(() => [
                      createVNode(VCard, { class: "sticky-top" }, {
                        default: withCtx(() => [
                          createVNode(VCardTitle, { class: "text-h5 font-weight-bold" }, {
                            default: withCtx(() => [
                              createTextVNode("Order Summary")
                            ]),
                            _: 1
                          }),
                          createVNode(VCardText, null, {
                            default: withCtx(() => [
                              createVNode("div", { class: "d-flex justify-space-between mb-2" }, [
                                createVNode("span", null, "Items (" + toDisplayString(unref(cartCount)) + ")", 1),
                                createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                              ]),
                              createVNode(VDivider, { class: "my-4" }),
                              createVNode("div", { class: "d-flex justify-space-between text-h6 font-weight-bold mb-4" }, [
                                createVNode("span", null, "Total"),
                                createVNode("span", null, "AED " + toDisplayString(unref(totalPrice).toFixed(2)), 1)
                              ]),
                              createVNode(VBtn, {
                                color: "black",
                                size: "large",
                                block: "",
                                class: "mb-2"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(" Checkout ")
                                ]),
                                _: 1
                              }),
                              createVNode(VBtn, {
                                variant: "outlined",
                                size: "large",
                                block: "",
                                onClick: unref(clearCart)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(" Clear Cart ")
                                ]),
                                _: 1
                              }, 8, ["onClick"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : (openBlock(), createBlock(VRow, { key: 1 }, {
                default: withCtx(() => [
                  createVNode(VCol, {
                    cols: "12",
                    class: "text-center py-16"
                  }, {
                    default: withCtx(() => [
                      createVNode(VIcon, {
                        size: "100",
                        color: "grey-lighten-1"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("mdi-cart-outline")
                        ]),
                        _: 1
                      }),
                      createVNode("h2", { class: "text-h4 mt-4 mb-2" }, "Your cart is empty"),
                      createVNode("p", { class: "text-grey mb-6" }, "Add some products to get started"),
                      createVNode(VBtn, {
                        color: "black",
                        size: "large",
                        to: "/"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Continue Shopping")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/carts/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-55d1d4a5"]]);

export { index as default };
//# sourceMappingURL=index-CyfycAUk.mjs.map
