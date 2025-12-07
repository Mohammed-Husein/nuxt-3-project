import { defineComponent, ref, computed, mergeProps, withCtx, unref, isRef, createVNode, toDisplayString, withModifiers, createBlock, openBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { useSpecialOfferStore } from './specialoffer-BVZDnpbw.mjs';
import { useCartsStore } from './cart-CG24D08U.mjs';
import { b as useNuxtApp, a as useDisplay, n as navigateTo } from './server.mjs';
import { storeToRefs } from 'pinia';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { V as VContainer } from './VContainer-DBeWnHWk.mjs';
import { V as VCarousel, a as VCarouselItem } from './VCarouselItem-CFAme8AQ.mjs';
import { u as useSEO, V as VRow, a as VCol, b as VBtn } from './useSEO-CJ9B283W.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Bqw3aXfE.mjs';
import { V as VCard, a as VImg, b as VCardText } from './VCard-Cr3EsIP3.mjs';
import './endpoint-bI9U9iI6.mjs';
import './useApi-C1L-jVfD.mjs';
import 'axios';
import 'jwt-decode';
import 'sweetalert2';
import 'object-to-formdata';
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
import './tag-Bu6quDOl.mjs';
import './dimensions-B-UACVTw.mjs';
import './ssrBoot-Crf1bVSC.mjs';
import './intersectionObserver-Br5mJc1D.mjs';
import './VProgressCircular-Ct07rmmo.mjs';

const _sfc_main$2 = {
  __name: "SpecialOffer",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useSpecialOfferStore();
    const { specialOfferList } = storeToRefs(store);
    const cartStore = useCartsStore();
    const loading = ref(true);
    const currentSlide = ref(0);
    const { xs, sm } = useDisplay();
    const addToCart = (product) => {
      cartStore.addToCart(product);
    };
    const slidesPerView = computed(() => xs.value ? 1 : sm.value ? 2 : 4);
    const chunkedOffers = computed(() => {
      const chunks = [];
      for (let i = 0; i < specialOfferList.value.length; i += slidesPerView.value) {
        chunks.push(specialOfferList.value.slice(i, i + slidesPerView.value));
      }
      return chunks;
    });
    const navigateToProduct = (id) => navigateTo(`/specialOffer/${id}`);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-6" }, _attrs))} data-v-768a8e06>`);
      _push(ssrRenderComponent(VContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="text-3xl md:text-4xl font-bold mb-8" data-v-768a8e06${_scopeId}>SPECIAL OFFERS</h1>`);
            _push2(ssrRenderComponent(VCarousel, {
              modelValue: unref(currentSlide),
              "onUpdate:modelValue": ($event) => isRef(currentSlide) ? currentSlide.value = $event : null,
              "show-arrows": unref(specialOfferList).length > unref(slidesPerView),
              "hide-delimiters": "",
              height: "auto"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<!--[-->`);
                  ssrRenderList(unref(chunkedOffers), (chunk, i) => {
                    _push3(ssrRenderComponent(VCarouselItem, { key: i }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VRow, null, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<!--[-->`);
                                ssrRenderList(chunk, (offer) => {
                                  _push5(ssrRenderComponent(VCol, {
                                    key: offer.id,
                                    cols: "12",
                                    sm: "6",
                                    md: "3"
                                  }, {
                                    default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                      if (_push6) {
                                        if (unref(loading)) {
                                          _push6(ssrRenderComponent(VSkeletonLoader, { type: "card" }, null, _parent6, _scopeId5));
                                        } else {
                                          _push6(ssrRenderComponent(VCard, {
                                            class: "h-100 cursor-pointer product-card",
                                            onClick: ($event) => navigateToProduct(offer.id)
                                          }, {
                                            default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                              if (_push7) {
                                                _push7(`<div class="position-relative" data-v-768a8e06${_scopeId6}>`);
                                                _push7(ssrRenderComponent(VImg, {
                                                  src: offer.image,
                                                  "aspect-ratio": "1",
                                                  cover: ""
                                                }, null, _parent7, _scopeId6));
                                                _push7(`<div class="hover-icons" data-v-768a8e06${_scopeId6}>`);
                                                _push7(ssrRenderComponent(VBtn, {
                                                  icon: "mdi-cart",
                                                  size: "small",
                                                  color: "white",
                                                  class: "me-2",
                                                  onClick: ($event) => addToCart(offer)
                                                }, null, _parent7, _scopeId6));
                                                _push7(ssrRenderComponent(VBtn, {
                                                  icon: "mdi-heart-outline",
                                                  size: "small",
                                                  color: "white",
                                                  onClick: () => {
                                                  }
                                                }, null, _parent7, _scopeId6));
                                                _push7(`</div></div>`);
                                                _push7(ssrRenderComponent(VCardText, null, {
                                                  default: withCtx((_7, _push8, _parent8, _scopeId7) => {
                                                    if (_push8) {
                                                      _push8(`<h3 class="text-subtitle-1 mb-2" data-v-768a8e06${_scopeId7}>${ssrInterpolate(offer.title.substring(0, 50))}...</h3><div class="d-flex align-center" data-v-768a8e06${_scopeId7}><span class="text-decoration-line-through text-grey me-2" data-v-768a8e06${_scopeId7}>AED ${ssrInterpolate((offer.price * 1.2).toFixed(2))}</span><span class="text-h6 font-weight-bold" data-v-768a8e06${_scopeId7}>${ssrInterpolate(offer.price)}</span></div>`);
                                                    } else {
                                                      return [
                                                        createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                                        createVNode("div", { class: "d-flex align-center" }, [
                                                          createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                                          createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                                        ])
                                                      ];
                                                    }
                                                  }),
                                                  _: 2
                                                }, _parent7, _scopeId6));
                                              } else {
                                                return [
                                                  createVNode("div", { class: "position-relative" }, [
                                                    createVNode(VImg, {
                                                      src: offer.image,
                                                      "aspect-ratio": "1",
                                                      cover: ""
                                                    }, null, 8, ["src"]),
                                                    createVNode("div", { class: "hover-icons" }, [
                                                      createVNode(VBtn, {
                                                        icon: "mdi-cart",
                                                        size: "small",
                                                        color: "white",
                                                        class: "me-2",
                                                        onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                                      }, null, 8, ["onClick"]),
                                                      createVNode(VBtn, {
                                                        icon: "mdi-heart-outline",
                                                        size: "small",
                                                        color: "white",
                                                        onClick: withModifiers(() => {
                                                        }, ["stop"])
                                                      }, null, 8, ["onClick"])
                                                    ])
                                                  ]),
                                                  createVNode(VCardText, null, {
                                                    default: withCtx(() => [
                                                      createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                                      createVNode("div", { class: "d-flex align-center" }, [
                                                        createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                                        createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                                      ])
                                                    ]),
                                                    _: 2
                                                  }, 1024)
                                                ];
                                              }
                                            }),
                                            _: 2
                                          }, _parent6, _scopeId5));
                                        }
                                      } else {
                                        return [
                                          unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                            key: 0,
                                            type: "card"
                                          })) : (openBlock(), createBlock(VCard, {
                                            key: 1,
                                            class: "h-100 cursor-pointer product-card",
                                            onClick: ($event) => navigateToProduct(offer.id)
                                          }, {
                                            default: withCtx(() => [
                                              createVNode("div", { class: "position-relative" }, [
                                                createVNode(VImg, {
                                                  src: offer.image,
                                                  "aspect-ratio": "1",
                                                  cover: ""
                                                }, null, 8, ["src"]),
                                                createVNode("div", { class: "hover-icons" }, [
                                                  createVNode(VBtn, {
                                                    icon: "mdi-cart",
                                                    size: "small",
                                                    color: "white",
                                                    class: "me-2",
                                                    onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                                  }, null, 8, ["onClick"]),
                                                  createVNode(VBtn, {
                                                    icon: "mdi-heart-outline",
                                                    size: "small",
                                                    color: "white",
                                                    onClick: withModifiers(() => {
                                                    }, ["stop"])
                                                  }, null, 8, ["onClick"])
                                                ])
                                              ]),
                                              createVNode(VCardText, null, {
                                                default: withCtx(() => [
                                                  createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                                  createVNode("div", { class: "d-flex align-center" }, [
                                                    createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                                    createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                                  ])
                                                ]),
                                                _: 2
                                              }, 1024)
                                            ]),
                                            _: 2
                                          }, 1032, ["onClick"]))
                                        ];
                                      }
                                    }),
                                    _: 2
                                  }, _parent5, _scopeId4));
                                });
                                _push5(`<!--]-->`);
                              } else {
                                return [
                                  (openBlock(true), createBlock(Fragment, null, renderList(chunk, (offer) => {
                                    return openBlock(), createBlock(VCol, {
                                      key: offer.id,
                                      cols: "12",
                                      sm: "6",
                                      md: "3"
                                    }, {
                                      default: withCtx(() => [
                                        unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                          key: 0,
                                          type: "card"
                                        })) : (openBlock(), createBlock(VCard, {
                                          key: 1,
                                          class: "h-100 cursor-pointer product-card",
                                          onClick: ($event) => navigateToProduct(offer.id)
                                        }, {
                                          default: withCtx(() => [
                                            createVNode("div", { class: "position-relative" }, [
                                              createVNode(VImg, {
                                                src: offer.image,
                                                "aspect-ratio": "1",
                                                cover: ""
                                              }, null, 8, ["src"]),
                                              createVNode("div", { class: "hover-icons" }, [
                                                createVNode(VBtn, {
                                                  icon: "mdi-cart",
                                                  size: "small",
                                                  color: "white",
                                                  class: "me-2",
                                                  onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                                }, null, 8, ["onClick"]),
                                                createVNode(VBtn, {
                                                  icon: "mdi-heart-outline",
                                                  size: "small",
                                                  color: "white",
                                                  onClick: withModifiers(() => {
                                                  }, ["stop"])
                                                }, null, 8, ["onClick"])
                                              ])
                                            ]),
                                            createVNode(VCardText, null, {
                                              default: withCtx(() => [
                                                createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                                createVNode("div", { class: "d-flex align-center" }, [
                                                  createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                                  createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                                ])
                                              ]),
                                              _: 2
                                            }, 1024)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"]))
                                      ]),
                                      _: 2
                                    }, 1024);
                                  }), 128))
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VRow, null, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(chunk, (offer) => {
                                  return openBlock(), createBlock(VCol, {
                                    key: offer.id,
                                    cols: "12",
                                    sm: "6",
                                    md: "3"
                                  }, {
                                    default: withCtx(() => [
                                      unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                        key: 0,
                                        type: "card"
                                      })) : (openBlock(), createBlock(VCard, {
                                        key: 1,
                                        class: "h-100 cursor-pointer product-card",
                                        onClick: ($event) => navigateToProduct(offer.id)
                                      }, {
                                        default: withCtx(() => [
                                          createVNode("div", { class: "position-relative" }, [
                                            createVNode(VImg, {
                                              src: offer.image,
                                              "aspect-ratio": "1",
                                              cover: ""
                                            }, null, 8, ["src"]),
                                            createVNode("div", { class: "hover-icons" }, [
                                              createVNode(VBtn, {
                                                icon: "mdi-cart",
                                                size: "small",
                                                color: "white",
                                                class: "me-2",
                                                onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                              }, null, 8, ["onClick"]),
                                              createVNode(VBtn, {
                                                icon: "mdi-heart-outline",
                                                size: "small",
                                                color: "white",
                                                onClick: withModifiers(() => {
                                                }, ["stop"])
                                              }, null, 8, ["onClick"])
                                            ])
                                          ]),
                                          createVNode(VCardText, null, {
                                            default: withCtx(() => [
                                              createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                              createVNode("div", { class: "d-flex align-center" }, [
                                                createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                                createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                              ])
                                            ]),
                                            _: 2
                                          }, 1024)
                                        ]),
                                        _: 2
                                      }, 1032, ["onClick"]))
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 128))
                              ]),
                              _: 2
                            }, 1024)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  });
                  _push3(`<!--]-->`);
                } else {
                  return [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedOffers), (chunk, i) => {
                      return openBlock(), createBlock(VCarouselItem, { key: i }, {
                        default: withCtx(() => [
                          createVNode(VRow, null, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(chunk, (offer) => {
                                return openBlock(), createBlock(VCol, {
                                  key: offer.id,
                                  cols: "12",
                                  sm: "6",
                                  md: "3"
                                }, {
                                  default: withCtx(() => [
                                    unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                      key: 0,
                                      type: "card"
                                    })) : (openBlock(), createBlock(VCard, {
                                      key: 1,
                                      class: "h-100 cursor-pointer product-card",
                                      onClick: ($event) => navigateToProduct(offer.id)
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", { class: "position-relative" }, [
                                          createVNode(VImg, {
                                            src: offer.image,
                                            "aspect-ratio": "1",
                                            cover: ""
                                          }, null, 8, ["src"]),
                                          createVNode("div", { class: "hover-icons" }, [
                                            createVNode(VBtn, {
                                              icon: "mdi-cart",
                                              size: "small",
                                              color: "white",
                                              class: "me-2",
                                              onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                            }, null, 8, ["onClick"]),
                                            createVNode(VBtn, {
                                              icon: "mdi-heart-outline",
                                              size: "small",
                                              color: "white",
                                              onClick: withModifiers(() => {
                                              }, ["stop"])
                                            }, null, 8, ["onClick"])
                                          ])
                                        ]),
                                        createVNode(VCardText, null, {
                                          default: withCtx(() => [
                                            createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                            createVNode("div", { class: "d-flex align-center" }, [
                                              createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                              createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                            ])
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"]))
                                  ]),
                                  _: 2
                                }, 1024);
                              }), 128))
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
            }, _parent2, _scopeId));
            _push2(`<div class="d-none d-md-flex justify-center mt-6" data-v-768a8e06${_scopeId}><!--[-->`);
            ssrRenderList(unref(chunkedOffers).length, (index2) => {
              _push2(ssrRenderComponent(VBtn, {
                key: index2,
                color: unref(currentSlide) === index2 - 1 ? "black" : "grey",
                size: "small",
                class: "mx-1",
                style: { "min-width": "12px", "width": "12px", "height": "12px" },
                onClick: ($event) => currentSlide.value = index2 - 1
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("h1", { class: "text-3xl md:text-4xl font-bold mb-8" }, "SPECIAL OFFERS"),
              createVNode(VCarousel, {
                modelValue: unref(currentSlide),
                "onUpdate:modelValue": ($event) => isRef(currentSlide) ? currentSlide.value = $event : null,
                "show-arrows": unref(specialOfferList).length > unref(slidesPerView),
                "hide-delimiters": "",
                height: "auto"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedOffers), (chunk, i) => {
                    return openBlock(), createBlock(VCarouselItem, { key: i }, {
                      default: withCtx(() => [
                        createVNode(VRow, null, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(chunk, (offer) => {
                              return openBlock(), createBlock(VCol, {
                                key: offer.id,
                                cols: "12",
                                sm: "6",
                                md: "3"
                              }, {
                                default: withCtx(() => [
                                  unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                    key: 0,
                                    type: "card"
                                  })) : (openBlock(), createBlock(VCard, {
                                    key: 1,
                                    class: "h-100 cursor-pointer product-card",
                                    onClick: ($event) => navigateToProduct(offer.id)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", { class: "position-relative" }, [
                                        createVNode(VImg, {
                                          src: offer.image,
                                          "aspect-ratio": "1",
                                          cover: ""
                                        }, null, 8, ["src"]),
                                        createVNode("div", { class: "hover-icons" }, [
                                          createVNode(VBtn, {
                                            icon: "mdi-cart",
                                            size: "small",
                                            color: "white",
                                            class: "me-2",
                                            onClick: withModifiers(($event) => addToCart(offer), ["stop"])
                                          }, null, 8, ["onClick"]),
                                          createVNode(VBtn, {
                                            icon: "mdi-heart-outline",
                                            size: "small",
                                            color: "white",
                                            onClick: withModifiers(() => {
                                            }, ["stop"])
                                          }, null, 8, ["onClick"])
                                        ])
                                      ]),
                                      createVNode(VCardText, null, {
                                        default: withCtx(() => [
                                          createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                          createVNode("div", { class: "d-flex align-center" }, [
                                            createVNode("span", { class: "text-decoration-line-through text-grey me-2" }, "AED " + toDisplayString((offer.price * 1.2).toFixed(2)), 1),
                                            createVNode("span", { class: "text-h6 font-weight-bold" }, toDisplayString(offer.price), 1)
                                          ])
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    _: 2
                                  }, 1032, ["onClick"]))
                                ]),
                                _: 2
                              }, 1024);
                            }), 128))
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "onUpdate:modelValue", "show-arrows"]),
              createVNode("div", { class: "d-none d-md-flex justify-center mt-6" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedOffers).length, (index2) => {
                  return openBlock(), createBlock(VBtn, {
                    key: index2,
                    color: unref(currentSlide) === index2 - 1 ? "black" : "grey",
                    size: "small",
                    class: "mx-1",
                    style: { "min-width": "12px", "width": "12px", "height": "12px" },
                    onClick: ($event) => currentSlide.value = index2 - 1
                  }, null, 8, ["color", "onClick"]);
                }), 128))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/specialOffer.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-768a8e06"]]);
const _sfc_main$1 = {
  __name: "NewArrivals",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useSpecialOfferStore();
    const { specialOfferList } = storeToRefs(store);
    const loading = ref(true);
    const currentSlide = ref(0);
    const cardsPerView = computed(() => {
      return 4;
    });
    const cardWidth = computed(() => 100 / cardsPerView.value);
    const navigateToProduct = (id) => {
      navigateTo(`/specialOffer/${id}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-6" }, _attrs))} data-v-d535921c>`);
      _push(ssrRenderComponent(VContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="text-3xl md:text-4xl font-bold mb-8" data-v-d535921c${_scopeId}>NEW ARRIVALS</h1><div class="position-relative" data-v-d535921c${_scopeId}><div class="overflow-hidden" data-v-d535921c${_scopeId}><div class="d-flex transition-transform" style="${ssrRenderStyle({ transform: `translateX(-${unref(currentSlide) * unref(cardWidth)}%)` })}" data-v-d535921c${_scopeId}><!--[-->`);
            ssrRenderList(unref(specialOfferList), (offer) => {
              _push2(ssrRenderComponent(VCol, {
                key: offer.id,
                cols: "12",
                sm: "6",
                md: "3",
                class: "flex-shrink-0"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (unref(loading)) {
                      _push3(ssrRenderComponent(VSkeletonLoader, {
                        type: "card",
                        class: "mx-auto"
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(ssrRenderComponent(VCard, {
                        class: "h-100 cursor-pointer",
                        onClick: ($event) => navigateToProduct(offer.id)
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(VImg, {
                              src: offer.image,
                              "aspect-ratio": "1",
                              cover: ""
                            }, null, _parent4, _scopeId3));
                            _push4(ssrRenderComponent(VCardText, null, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<h3 class="text-subtitle-1 mb-2" data-v-d535921c${_scopeId4}>${ssrInterpolate(offer.title.substring(0, 50))}...</h3><div class="d-flex align-center" data-v-d535921c${_scopeId4}><span class="text-h6 font-weight-bold" data-v-d535921c${_scopeId4}>AED${ssrInterpolate(offer.price)}</span></div>`);
                                } else {
                                  return [
                                    createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                    createVNode("div", { class: "d-flex align-center" }, [
                                      createVNode("span", { class: "text-h6 font-weight-bold" }, "AED" + toDisplayString(offer.price), 1)
                                    ])
                                  ];
                                }
                              }),
                              _: 2
                            }, _parent4, _scopeId3));
                          } else {
                            return [
                              createVNode(VImg, {
                                src: offer.image,
                                "aspect-ratio": "1",
                                cover: ""
                              }, null, 8, ["src"]),
                              createVNode(VCardText, null, {
                                default: withCtx(() => [
                                  createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                  createVNode("div", { class: "d-flex align-center" }, [
                                    createVNode("span", { class: "text-h6 font-weight-bold" }, "AED" + toDisplayString(offer.price), 1)
                                  ])
                                ]),
                                _: 2
                              }, 1024)
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    }
                  } else {
                    return [
                      unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                        key: 0,
                        type: "card",
                        class: "mx-auto"
                      })) : (openBlock(), createBlock(VCard, {
                        key: 1,
                        class: "h-100 cursor-pointer",
                        onClick: ($event) => navigateToProduct(offer.id)
                      }, {
                        default: withCtx(() => [
                          createVNode(VImg, {
                            src: offer.image,
                            "aspect-ratio": "1",
                            cover: ""
                          }, null, 8, ["src"]),
                          createVNode(VCardText, null, {
                            default: withCtx(() => [
                              createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                              createVNode("div", { class: "d-flex align-center" }, [
                                createVNode("span", { class: "text-h6 font-weight-bold" }, "AED" + toDisplayString(offer.price), 1)
                              ])
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></div></div><div class="d-flex justify-center mt-6" data-v-d535921c${_scopeId}><!--[-->`);
            ssrRenderList(Math.ceil(unref(specialOfferList).length / unref(cardsPerView)), (index2) => {
              _push2(ssrRenderComponent(VBtn, {
                key: index2,
                color: Math.floor(unref(currentSlide) / unref(cardsPerView)) === index2 - 1 ? "black" : "grey",
                size: "small",
                class: "mx-1",
                style: { "min-width": "12px", "width": "12px", "height": "12px" },
                onClick: ($event) => currentSlide.value = (index2 - 1) * unref(cardsPerView)
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("h1", { class: "text-3xl md:text-4xl font-bold mb-8" }, "NEW ARRIVALS"),
              createVNode("div", { class: "position-relative" }, [
                createVNode("div", { class: "overflow-hidden" }, [
                  createVNode("div", {
                    class: "d-flex transition-transform",
                    style: { transform: `translateX(-${unref(currentSlide) * unref(cardWidth)}%)` }
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(specialOfferList), (offer) => {
                      return openBlock(), createBlock(VCol, {
                        key: offer.id,
                        cols: "12",
                        sm: "6",
                        md: "3",
                        class: "flex-shrink-0"
                      }, {
                        default: withCtx(() => [
                          unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                            key: 0,
                            type: "card",
                            class: "mx-auto"
                          })) : (openBlock(), createBlock(VCard, {
                            key: 1,
                            class: "h-100 cursor-pointer",
                            onClick: ($event) => navigateToProduct(offer.id)
                          }, {
                            default: withCtx(() => [
                              createVNode(VImg, {
                                src: offer.image,
                                "aspect-ratio": "1",
                                cover: ""
                              }, null, 8, ["src"]),
                              createVNode(VCardText, null, {
                                default: withCtx(() => [
                                  createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(offer.title.substring(0, 50)) + "...", 1),
                                  createVNode("div", { class: "d-flex align-center" }, [
                                    createVNode("span", { class: "text-h6 font-weight-bold" }, "AED" + toDisplayString(offer.price), 1)
                                  ])
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["onClick"]))
                        ]),
                        _: 2
                      }, 1024);
                    }), 128))
                  ], 4)
                ]),
                createVNode("div", { class: "d-flex justify-center mt-6" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(Math.ceil(unref(specialOfferList).length / unref(cardsPerView)), (index2) => {
                    return openBlock(), createBlock(VBtn, {
                      key: index2,
                      color: Math.floor(unref(currentSlide) / unref(cardsPerView)) === index2 - 1 ? "black" : "grey",
                      size: "small",
                      class: "mx-1",
                      style: { "min-width": "12px", "width": "12px", "height": "12px" },
                      onClick: ($event) => currentSlide.value = (index2 - 1) * unref(cardsPerView)
                    }, null, 8, ["color", "onClick"]);
                  }), 128))
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/newArrivals.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-d535921c"]]);
const _imports_0 = "" + __buildAssetsURL("Header.D6GdA4CE.jpg");
const _imports_1 = "" + __buildAssetsURL("Jewelry.DXmhYzHI.jpg");
const _imports_2 = "" + __buildAssetsURL("Untitled-1.CTqtW0I7.jpg");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { $dir: dir, $isRTL: isRTL } = useNuxtApp();
    useSEO({
      title: "Home - Developer Test",
      description: "Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_special_offer = __nuxt_component_0;
      const _component_new_arrivals = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-55e749b4><section class="animate-on-scroll relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden" dir="ltr" data-v-55e749b4><div class="absolute inset-0" data-v-55e749b4><img${ssrRenderAttr("src", _imports_0)} alt="Electronics Sale" class="w-full h-full object-contain" data-v-55e749b4><div class="absolute inset-0 bg-opacity-20" data-v-55e749b4></div></div><div class="relative z-10 container mx-auto xl:px-0 h-full flex items-center" data-v-55e749b4><div class="max-w-lg" data-v-55e749b4><h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-3 md:mb-4 leading-tight" data-v-55e749b4>SALE</h1><p class="text-base sm:text-lg md:text-xl font-bold text-black mb-4 md:mb-8 leading-relaxed" data-v-55e749b4>ACCESS A LIMITED SELECTION<br data-v-55e749b4>WITH UP TO 70% OFF</p><button class="shop-now-btn bg-black text-white px-4 sm:px-6 md:px-8 py-2 md:py-3 text-sm sm:text-base md:text-lg font-medium hover:bg-gray-800 transition-colors duration-300 flex items-center gap-2 md:gap-3 group relative" data-v-55e749b4> SHOP NOW <svg class="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-55e749b4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-v-55e749b4></path></svg></button></div></div></section><section class="animate-on-scroll relative w-full h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden mt-5" data-v-55e749b4><div class="absolute inset-0 bg-black" data-v-55e749b4><img${ssrRenderAttr("src", _imports_1)} alt="Jewelry Collection" class="w-full h-full object-contain" data-v-55e749b4></div><div class="relative z-10 container mx-auto px-4 xl:px-0 h-full flex items-center" data-v-55e749b4><div class="see-more-btn absolute bottom-8 left-8" data-v-55e749b4><button class="bg-white text-black px-8 py-3 text-sm font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center gap-3 group" data-v-55e749b4> SEE MORE <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-55e749b4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-v-55e749b4></path></svg></button></div></div></section>`);
      _push(ssrRenderComponent(_component_special_offer, null, null, _parent));
      _push(`<section class="animate-on-scroll relative w-full h-[600px] md:h-[600px] lg:h-[600px] overflow-hidden" data-v-55e749b4><div class="absolute inset-0" data-v-55e749b4><img${ssrRenderAttr("src", _imports_2)} alt="image" class="w-full h-full object-contain" data-v-55e749b4></div></section>`);
      _push(ssrRenderComponent(_component_new_arrivals, null, null, _parent));
      _push(`<section class="animate-on-scroll relative bg-yellow-400 py-16 mt-5" dir="ltr" data-v-55e749b4><div class="container mx-auto px-4 xl:px-0" data-v-55e749b4><div class="flex flex-col md:flex-row items-center justify-between" data-v-55e749b4><div class="text-center md:text-left mb-6 md:mb-0" data-v-55e749b4><h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-black" data-v-55e749b4> BECOME A MEMBER &amp; GET 15% OFF </h2></div><div class="flex-shrink-0" data-v-55e749b4><button class="bg-black text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors duration-300 flex items-center gap-3 group" data-v-55e749b4> SIGN UP FOR FREE <svg class="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-55e749b4><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-v-55e749b4></path></svg></button></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-55e749b4"]]);

export { index as default };
//# sourceMappingURL=index-Bgh3ccBA.mjs.map
