import { ref, computed, mergeProps, withCtx, unref, isRef, createVNode, toDisplayString, withModifiers, createBlock, openBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { useSpecialOfferStore } from './specialoffer-BVZDnpbw.mjs';
import { useCartsStore } from './cart-CG24D08U.mjs';
import { a as useDisplay, n as navigateTo } from './server.mjs';
import { storeToRefs } from 'pinia';
import { u as useSEO, V as VRow, a as VCol, b as VBtn } from './useSEO-CJ9B283W.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { V as VContainer } from './VContainer-DBeWnHWk.mjs';
import { V as VCarousel, a as VCarouselItem } from './VCarouselItem-CFAme8AQ.mjs';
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
import './intersectionObserver-Br5mJc1D.mjs';
import './VProgressCircular-Ct07rmmo.mjs';
import './ssrBoot-Crf1bVSC.mjs';

const _sfc_main = {
  __name: "electronics",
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
    const electronicsProducts = computed(
      () => specialOfferList.value.filter((p) => p.category === "electronics")
    );
    const chunkedProducts = computed(() => {
      const chunks = [];
      for (let i = 0; i < electronicsProducts.value.length; i += slidesPerView.value) {
        chunks.push(electronicsProducts.value.slice(i, i + slidesPerView.value));
      }
      return chunks;
    });
    const navigateToProduct = (id) => navigateTo(`/specialOffer/${id}`);
    useSEO({
      title: "Electronics - Developer Test",
      description: "Discover amazing deals on electronics. Shop now with up to 70% off!"
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-6" }, _attrs))} data-v-1fd67737>`);
      _push(ssrRenderComponent(VContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="text-3xl md:text-4xl font-bold mb-8" data-v-1fd67737${_scopeId}>ELECTRONICS</h1>`);
            if (unref(chunkedProducts).length > 1) {
              _push2(ssrRenderComponent(VCarousel, {
                modelValue: unref(currentSlide),
                "onUpdate:modelValue": ($event) => isRef(currentSlide) ? currentSlide.value = $event : null,
                "show-arrows": true,
                "hide-delimiters": "",
                height: "auto"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(unref(chunkedProducts), (chunk, i) => {
                      _push3(ssrRenderComponent(VCarouselItem, { key: i }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(VRow, null, {
                              default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                if (_push5) {
                                  _push5(`<!--[-->`);
                                  ssrRenderList(chunk, (product) => {
                                    _push5(ssrRenderComponent(VCol, {
                                      key: product.id,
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
                                              onClick: ($event) => navigateToProduct(product.id)
                                            }, {
                                              default: withCtx((_6, _push7, _parent7, _scopeId6) => {
                                                if (_push7) {
                                                  _push7(`<div class="position-relative" data-v-1fd67737${_scopeId6}>`);
                                                  _push7(ssrRenderComponent(VImg, {
                                                    src: product.image,
                                                    "aspect-ratio": "1",
                                                    cover: ""
                                                  }, null, _parent7, _scopeId6));
                                                  _push7(`<div class="hover-icons" data-v-1fd67737${_scopeId6}>`);
                                                  _push7(ssrRenderComponent(VBtn, {
                                                    icon: "mdi-cart",
                                                    size: "small",
                                                    color: "white",
                                                    class: "me-2",
                                                    onClick: ($event) => addToCart(product)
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
                                                        _push8(`<h3 class="text-subtitle-1 mb-2" data-v-1fd67737${_scopeId7}>${ssrInterpolate(product.title.substring(0, 50))}...</h3><div class="d-flex align-center" data-v-1fd67737${_scopeId7}><span class="text-h6 font-weight-bold" data-v-1fd67737${_scopeId7}>AED ${ssrInterpolate(product.price)}</span></div>`);
                                                      } else {
                                                        return [
                                                          createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                                          createVNode("div", { class: "d-flex align-center" }, [
                                                            createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                                                        src: product.image,
                                                        "aspect-ratio": "1",
                                                        cover: ""
                                                      }, null, 8, ["src"]),
                                                      createVNode("div", { class: "hover-icons" }, [
                                                        createVNode(VBtn, {
                                                          icon: "mdi-cart",
                                                          size: "small",
                                                          color: "white",
                                                          class: "me-2",
                                                          onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                                        createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                                        createVNode("div", { class: "d-flex align-center" }, [
                                                          createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                                              onClick: ($event) => navigateToProduct(product.id)
                                            }, {
                                              default: withCtx(() => [
                                                createVNode("div", { class: "position-relative" }, [
                                                  createVNode(VImg, {
                                                    src: product.image,
                                                    "aspect-ratio": "1",
                                                    cover: ""
                                                  }, null, 8, ["src"]),
                                                  createVNode("div", { class: "hover-icons" }, [
                                                    createVNode(VBtn, {
                                                      icon: "mdi-cart",
                                                      size: "small",
                                                      color: "white",
                                                      class: "me-2",
                                                      onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                                    createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                                    createVNode("div", { class: "d-flex align-center" }, [
                                                      createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                                    (openBlock(true), createBlock(Fragment, null, renderList(chunk, (product) => {
                                      return openBlock(), createBlock(VCol, {
                                        key: product.id,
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
                                            onClick: ($event) => navigateToProduct(product.id)
                                          }, {
                                            default: withCtx(() => [
                                              createVNode("div", { class: "position-relative" }, [
                                                createVNode(VImg, {
                                                  src: product.image,
                                                  "aspect-ratio": "1",
                                                  cover: ""
                                                }, null, 8, ["src"]),
                                                createVNode("div", { class: "hover-icons" }, [
                                                  createVNode(VBtn, {
                                                    icon: "mdi-cart",
                                                    size: "small",
                                                    color: "white",
                                                    class: "me-2",
                                                    onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                                  createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                                  createVNode("div", { class: "d-flex align-center" }, [
                                                    createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                                  (openBlock(true), createBlock(Fragment, null, renderList(chunk, (product) => {
                                    return openBlock(), createBlock(VCol, {
                                      key: product.id,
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
                                          onClick: ($event) => navigateToProduct(product.id)
                                        }, {
                                          default: withCtx(() => [
                                            createVNode("div", { class: "position-relative" }, [
                                              createVNode(VImg, {
                                                src: product.image,
                                                "aspect-ratio": "1",
                                                cover: ""
                                              }, null, 8, ["src"]),
                                              createVNode("div", { class: "hover-icons" }, [
                                                createVNode(VBtn, {
                                                  icon: "mdi-cart",
                                                  size: "small",
                                                  color: "white",
                                                  class: "me-2",
                                                  onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                                createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                                createVNode("div", { class: "d-flex align-center" }, [
                                                  createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedProducts), (chunk, i) => {
                        return openBlock(), createBlock(VCarouselItem, { key: i }, {
                          default: withCtx(() => [
                            createVNode(VRow, null, {
                              default: withCtx(() => [
                                (openBlock(true), createBlock(Fragment, null, renderList(chunk, (product) => {
                                  return openBlock(), createBlock(VCol, {
                                    key: product.id,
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
                                        onClick: ($event) => navigateToProduct(product.id)
                                      }, {
                                        default: withCtx(() => [
                                          createVNode("div", { class: "position-relative" }, [
                                            createVNode(VImg, {
                                              src: product.image,
                                              "aspect-ratio": "1",
                                              cover: ""
                                            }, null, 8, ["src"]),
                                            createVNode("div", { class: "hover-icons" }, [
                                              createVNode(VBtn, {
                                                icon: "mdi-cart",
                                                size: "small",
                                                color: "white",
                                                class: "me-2",
                                                onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                              createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                              createVNode("div", { class: "d-flex align-center" }, [
                                                createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
            } else {
              _push2(ssrRenderComponent(VRow, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(unref(electronicsProducts), (product) => {
                      _push3(ssrRenderComponent(VCol, {
                        key: product.id,
                        cols: "12",
                        sm: "6",
                        md: "3"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            if (unref(loading)) {
                              _push4(ssrRenderComponent(VSkeletonLoader, { type: "card" }, null, _parent4, _scopeId3));
                            } else {
                              _push4(ssrRenderComponent(VCard, {
                                class: "h-100 cursor-pointer product-card",
                                onClick: ($event) => navigateToProduct(product.id)
                              }, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  if (_push5) {
                                    _push5(`<div class="position-relative" data-v-1fd67737${_scopeId4}>`);
                                    _push5(ssrRenderComponent(VImg, {
                                      src: product.image,
                                      "aspect-ratio": "1",
                                      cover: ""
                                    }, null, _parent5, _scopeId4));
                                    _push5(`<div class="hover-icons" data-v-1fd67737${_scopeId4}>`);
                                    _push5(ssrRenderComponent(VBtn, {
                                      icon: "mdi-cart",
                                      size: "small",
                                      color: "white",
                                      class: "me-2",
                                      onClick: ($event) => addToCart(product)
                                    }, null, _parent5, _scopeId4));
                                    _push5(ssrRenderComponent(VBtn, {
                                      icon: "mdi-heart-outline",
                                      size: "small",
                                      color: "white",
                                      onClick: () => {
                                      }
                                    }, null, _parent5, _scopeId4));
                                    _push5(`</div></div>`);
                                    _push5(ssrRenderComponent(VCardText, null, {
                                      default: withCtx((_5, _push6, _parent6, _scopeId5) => {
                                        if (_push6) {
                                          _push6(`<h3 class="text-subtitle-1 mb-2" data-v-1fd67737${_scopeId5}>${ssrInterpolate(product.title.substring(0, 50))}...</h3><div class="d-flex align-center" data-v-1fd67737${_scopeId5}><span class="text-h6 font-weight-bold" data-v-1fd67737${_scopeId5}>AED ${ssrInterpolate(product.price)}</span></div>`);
                                        } else {
                                          return [
                                            createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                            createVNode("div", { class: "d-flex align-center" }, [
                                              createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
                                            ])
                                          ];
                                        }
                                      }),
                                      _: 2
                                    }, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode("div", { class: "position-relative" }, [
                                        createVNode(VImg, {
                                          src: product.image,
                                          "aspect-ratio": "1",
                                          cover: ""
                                        }, null, 8, ["src"]),
                                        createVNode("div", { class: "hover-icons" }, [
                                          createVNode(VBtn, {
                                            icon: "mdi-cart",
                                            size: "small",
                                            color: "white",
                                            class: "me-2",
                                            onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                          createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                          createVNode("div", { class: "d-flex align-center" }, [
                                            createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
                                          ])
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ];
                                  }
                                }),
                                _: 2
                              }, _parent4, _scopeId3));
                            }
                          } else {
                            return [
                              unref(loading) ? (openBlock(), createBlock(VSkeletonLoader, {
                                key: 0,
                                type: "card"
                              })) : (openBlock(), createBlock(VCard, {
                                key: 1,
                                class: "h-100 cursor-pointer product-card",
                                onClick: ($event) => navigateToProduct(product.id)
                              }, {
                                default: withCtx(() => [
                                  createVNode("div", { class: "position-relative" }, [
                                    createVNode(VImg, {
                                      src: product.image,
                                      "aspect-ratio": "1",
                                      cover: ""
                                    }, null, 8, ["src"]),
                                    createVNode("div", { class: "hover-icons" }, [
                                      createVNode(VBtn, {
                                        icon: "mdi-cart",
                                        size: "small",
                                        color: "white",
                                        class: "me-2",
                                        onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                      createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                      createVNode("div", { class: "d-flex align-center" }, [
                                        createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                      }, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(electronicsProducts), (product) => {
                        return openBlock(), createBlock(VCol, {
                          key: product.id,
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
                              onClick: ($event) => navigateToProduct(product.id)
                            }, {
                              default: withCtx(() => [
                                createVNode("div", { class: "position-relative" }, [
                                  createVNode(VImg, {
                                    src: product.image,
                                    "aspect-ratio": "1",
                                    cover: ""
                                  }, null, 8, ["src"]),
                                  createVNode("div", { class: "hover-icons" }, [
                                    createVNode(VBtn, {
                                      icon: "mdi-cart",
                                      size: "small",
                                      color: "white",
                                      class: "me-2",
                                      onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                    createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                    createVNode("div", { class: "d-flex align-center" }, [
                                      createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                _: 1
              }, _parent2, _scopeId));
            }
            if (unref(chunkedProducts).length > 1) {
              _push2(`<div class="d-flex justify-center mt-6" data-v-1fd67737${_scopeId}><!--[-->`);
              ssrRenderList(unref(chunkedProducts).length, (index) => {
                _push2(ssrRenderComponent(VBtn, {
                  key: index,
                  color: unref(currentSlide) === index - 1 ? "black" : "grey",
                  size: "small",
                  class: "mx-1",
                  style: { "min-width": "12px", "width": "12px", "height": "12px" },
                  onClick: ($event) => currentSlide.value = index - 1
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("h1", { class: "text-3xl md:text-4xl font-bold mb-8" }, "ELECTRONICS"),
              unref(chunkedProducts).length > 1 ? (openBlock(), createBlock(VCarousel, {
                key: 0,
                modelValue: unref(currentSlide),
                "onUpdate:modelValue": ($event) => isRef(currentSlide) ? currentSlide.value = $event : null,
                "show-arrows": true,
                "hide-delimiters": "",
                height: "auto"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedProducts), (chunk, i) => {
                    return openBlock(), createBlock(VCarouselItem, { key: i }, {
                      default: withCtx(() => [
                        createVNode(VRow, null, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(chunk, (product) => {
                              return openBlock(), createBlock(VCol, {
                                key: product.id,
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
                                    onClick: ($event) => navigateToProduct(product.id)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", { class: "position-relative" }, [
                                        createVNode(VImg, {
                                          src: product.image,
                                          "aspect-ratio": "1",
                                          cover: ""
                                        }, null, 8, ["src"]),
                                        createVNode("div", { class: "hover-icons" }, [
                                          createVNode(VBtn, {
                                            icon: "mdi-cart",
                                            size: "small",
                                            color: "white",
                                            class: "me-2",
                                            onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                          createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                          createVNode("div", { class: "d-flex align-center" }, [
                                            createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
              }, 8, ["modelValue", "onUpdate:modelValue"])) : (openBlock(), createBlock(VRow, { key: 1 }, {
                default: withCtx(() => [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(electronicsProducts), (product) => {
                    return openBlock(), createBlock(VCol, {
                      key: product.id,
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
                          onClick: ($event) => navigateToProduct(product.id)
                        }, {
                          default: withCtx(() => [
                            createVNode("div", { class: "position-relative" }, [
                              createVNode(VImg, {
                                src: product.image,
                                "aspect-ratio": "1",
                                cover: ""
                              }, null, 8, ["src"]),
                              createVNode("div", { class: "hover-icons" }, [
                                createVNode(VBtn, {
                                  icon: "mdi-cart",
                                  size: "small",
                                  color: "white",
                                  class: "me-2",
                                  onClick: withModifiers(($event) => addToCart(product), ["stop"])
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
                                createVNode("h3", { class: "text-subtitle-1 mb-2" }, toDisplayString(product.title.substring(0, 50)) + "...", 1),
                                createVNode("div", { class: "d-flex align-center" }, [
                                  createVNode("span", { class: "text-h6 font-weight-bold" }, "AED " + toDisplayString(product.price), 1)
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
                _: 1
              })),
              unref(chunkedProducts).length > 1 ? (openBlock(), createBlock("div", {
                key: 2,
                class: "d-flex justify-center mt-6"
              }, [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(chunkedProducts).length, (index) => {
                  return openBlock(), createBlock(VBtn, {
                    key: index,
                    color: unref(currentSlide) === index - 1 ? "black" : "grey",
                    size: "small",
                    class: "mx-1",
                    style: { "min-width": "12px", "width": "12px", "height": "12px" },
                    onClick: ($event) => currentSlide.value = index - 1
                  }, null, 8, ["color", "onClick"]);
                }), 128))
              ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/electronics.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const electronics = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1fd67737"]]);

export { electronics as default };
//# sourceMappingURL=electronics-z5Fos26v.mjs.map
