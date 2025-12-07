import { ref, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, createBlock, createCommentVNode, openBlock, computed, shallowRef, useId, normalizeStyle, normalizeClass, createElementVNode, Fragment, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { useSpecialOfferStore } from './specialoffer-BVZDnpbw.mjs';
import { useCartsStore } from './cart-CG24D08U.mjs';
import { l as useRoute, g as genericComponent, p as propsFactory, e as useLocale, c as provideTheme, h as useProxiedModel, i as clamp, j as createRange, m as makeThemeProps, I as IconValue } from './server.mjs';
import { storeToRefs } from 'pinia';
import { u as useSEO, V as VRow, a as VCol, b as VBtn } from './useSEO-CJ9B283W.mjs';
import { V as VContainer } from './VContainer-DBeWnHWk.mjs';
import { V as VProgressCircular } from './VProgressCircular-Ct07rmmo.mjs';
import { V as VCard, a as VImg, f as makeDensityProps } from './VCard-Cr3EsIP3.mjs';
import { u as useRender, m as makeTagProps, a as makeComponentProps } from './tag-Bu6quDOl.mjs';
import { m as makeSizeProps } from './intersectionObserver-Br5mJc1D.mjs';
import { V as VChip } from './VChip-DsRI7Y5D.mjs';
import { V as VSkeletonLoader } from './VSkeletonLoader-Bqw3aXfE.mjs';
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
import './dimensions-B-UACVTw.mjs';
import './index-S2ogJ3MK.mjs';

const makeVRatingProps = propsFactory({
  name: String,
  itemAriaLabel: {
    type: String,
    default: "$vuetify.rating.ariaLabel.item"
  },
  activeColor: String,
  color: String,
  clearable: Boolean,
  disabled: Boolean,
  emptyIcon: {
    type: IconValue,
    default: "$ratingEmpty"
  },
  fullIcon: {
    type: IconValue,
    default: "$ratingFull"
  },
  halfIncrements: Boolean,
  hover: Boolean,
  length: {
    type: [Number, String],
    default: 5
  },
  readonly: Boolean,
  modelValue: {
    type: [Number, String],
    default: 0
  },
  itemLabels: Array,
  itemLabelPosition: {
    type: String,
    default: "top",
    validator: (v) => ["top", "bottom"].includes(v)
  },
  ripple: Boolean,
  ...makeComponentProps(),
  ...makeDensityProps(),
  ...makeSizeProps(),
  ...makeTagProps(),
  ...makeThemeProps()
}, "VRating");
const VRating = genericComponent()({
  name: "VRating",
  props: makeVRatingProps(),
  emits: {
    "update:modelValue": (value) => true
  },
  setup(props, _ref) {
    let {
      slots
    } = _ref;
    const {
      t
    } = useLocale();
    const {
      themeClasses
    } = provideTheme(props);
    const rating = useProxiedModel(props, "modelValue");
    const normalizedValue = computed(() => clamp(parseFloat(rating.value), 0, Number(props.length)));
    const range = computed(() => createRange(Number(props.length), 1));
    const increments = computed(() => range.value.flatMap((v) => props.halfIncrements ? [v - 0.5, v] : [v]));
    const hoverIndex = shallowRef(-1);
    const itemState = computed(() => increments.value.map((value) => {
      const isHovering = props.hover && hoverIndex.value > -1;
      const isFilled = normalizedValue.value >= value;
      const isHovered = hoverIndex.value >= value;
      const isFullIcon = isHovering ? isHovered : isFilled;
      const icon = isFullIcon ? props.fullIcon : props.emptyIcon;
      const activeColor = props.activeColor ?? props.color;
      const color = isFilled || isHovered ? activeColor : props.color;
      return {
        isFilled,
        isHovered,
        icon,
        color
      };
    }));
    const eventState = computed(() => [0, ...increments.value].map((value) => {
      function onMouseenter() {
        hoverIndex.value = value;
      }
      function onMouseleave() {
        hoverIndex.value = -1;
      }
      function onClick() {
        if (props.disabled || props.readonly) return;
        rating.value = normalizedValue.value === value && props.clearable ? 0 : value;
      }
      return {
        onMouseenter: props.hover ? onMouseenter : void 0,
        onMouseleave: props.hover ? onMouseleave : void 0,
        onClick
      };
    }));
    const uid = useId();
    const name = computed(() => props.name ?? `v-rating-${uid}`);
    function VRatingItem(_ref2) {
      let {
        value,
        index,
        showStar = true
      } = _ref2;
      const {
        onMouseenter,
        onMouseleave,
        onClick
      } = eventState.value[index + 1];
      const id = `${name.value}-${String(value).replace(".", "-")}`;
      const btnProps = {
        color: itemState.value[index]?.color,
        density: props.density,
        disabled: props.disabled,
        icon: itemState.value[index]?.icon,
        ripple: props.ripple,
        size: props.size,
        variant: "plain"
      };
      return createElementVNode(Fragment, null, [createElementVNode("label", {
        "for": id,
        "class": normalizeClass({
          "v-rating__item--half": props.halfIncrements && value % 1 > 0,
          "v-rating__item--full": props.halfIncrements && value % 1 === 0
        }),
        "onMouseenter": onMouseenter,
        "onMouseleave": onMouseleave,
        "onClick": onClick
      }, [createElementVNode("span", {
        "class": "v-rating__hidden"
      }, [t(props.itemAriaLabel, value, props.length)]), !showStar ? void 0 : slots.item ? slots.item({
        ...itemState.value[index],
        props: btnProps,
        value,
        index,
        rating: normalizedValue.value
      }) : createVNode(VBtn, mergeProps({
        "aria-label": t(props.itemAriaLabel, value, props.length)
      }, btnProps), null)]), createElementVNode("input", {
        "class": "v-rating__hidden",
        "name": name.value,
        "id": id,
        "type": "radio",
        "value": value,
        "checked": normalizedValue.value === value,
        "tabindex": -1,
        "readonly": props.readonly,
        "disabled": props.disabled
      }, null)]);
    }
    function createLabel(labelProps) {
      if (slots["item-label"]) return slots["item-label"](labelProps);
      if (labelProps.label) return createElementVNode("span", null, [labelProps.label]);
      return createElementVNode("span", null, [createTextVNode(" ")]);
    }
    useRender(() => {
      const hasLabels = !!props.itemLabels?.length || slots["item-label"];
      return createVNode(props.tag, {
        "class": normalizeClass(["v-rating", {
          "v-rating--hover": props.hover,
          "v-rating--readonly": props.readonly
        }, themeClasses.value, props.class]),
        "style": normalizeStyle(props.style)
      }, {
        default: () => [createVNode(VRatingItem, {
          "value": 0,
          "index": -1,
          "showStar": false
        }, null), range.value.map((value, i) => createElementVNode("div", {
          "class": "v-rating__wrapper"
        }, [hasLabels && props.itemLabelPosition === "top" ? createLabel({
          value,
          index: i,
          label: props.itemLabels?.[i]
        }) : void 0, createElementVNode("div", {
          "class": "v-rating__item"
        }, [props.halfIncrements ? createElementVNode(Fragment, null, [createVNode(VRatingItem, {
          "value": value - 0.5,
          "index": i * 2
        }, null), createVNode(VRatingItem, {
          "value": value,
          "index": i * 2 + 1
        }, null)]) : createVNode(VRatingItem, {
          "value": value,
          "index": i
        }, null)]), hasLabels && props.itemLabelPosition === "bottom" ? createLabel({
          value,
          index: i,
          label: props.itemLabels?.[i]
        }) : void 0]))]
      });
    });
    return {};
  }
});
const _sfc_main = {
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    route.params.id;
    const store = useSpecialOfferStore();
    const { offerDetails } = storeToRefs(store);
    const cartStore = useCartsStore();
    const loading = ref(true);
    const handleAddToCart = () => {
      cartStore.addToCart(offerDetails.value);
    };
    useSEO({
      title: `${offerDetails.value.title} - Special Offer`,
      description: "Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!"
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-6" }, _attrs))}>`);
      _push(ssrRenderComponent(VContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(loading)) {
              _push2(`<div class="d-flex flex-column justify-center align-center" style="${ssrRenderStyle({ "min-height": "400px" })}"${_scopeId}>`);
              _push2(ssrRenderComponent(VProgressCircular, {
                indeterminate: "",
                color: "primary",
                size: "64"
              }, null, _parent2, _scopeId));
              _push2(`<p class="text-h6 mt-4 text-primary"${_scopeId}>Loading...</p></div>`);
            } else if (unref(offerDetails)) {
              _push2(ssrRenderComponent(VRow, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      md: "6"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VCard, { class: "pa-4" }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(ssrRenderComponent(VImg, {
                                  src: unref(offerDetails).image,
                                  "aspect-ratio": "1",
                                  contain: ""
                                }, null, _parent5, _scopeId4));
                              } else {
                                return [
                                  createVNode(VImg, {
                                    src: unref(offerDetails).image,
                                    "aspect-ratio": "1",
                                    contain: ""
                                  }, null, 8, ["src"])
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VCard, { class: "pa-4" }, {
                              default: withCtx(() => [
                                createVNode(VImg, {
                                  src: unref(offerDetails).image,
                                  "aspect-ratio": "1",
                                  contain: ""
                                }, null, 8, ["src"])
                              ]),
                              _: 1
                            })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      md: "6"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<h1 class="text-3xl font-bold mb-4"${_scopeId3}>${ssrInterpolate(unref(offerDetails).title)}</h1>`);
                          if (unref(offerDetails).rating) {
                            _push4(`<div class="d-flex align-center mb-4"${_scopeId3}>`);
                            _push4(ssrRenderComponent(VRating, {
                              "model-value": unref(offerDetails).rating.rate,
                              color: "amber",
                              density: "compact",
                              "half-increments": "",
                              readonly: "",
                              size: "small"
                            }, null, _parent4, _scopeId3));
                            _push4(`<span class="text-grey ms-2"${_scopeId3}>(${ssrInterpolate(unref(offerDetails).rating.count)} reviews)</span></div>`);
                          } else {
                            _push4(`<!---->`);
                          }
                          _push4(`<div class="mb-6"${_scopeId3}><span class="text-4xl font-bold"${_scopeId3}>AED ${ssrInterpolate(unref(offerDetails).price)}</span></div><div class="mb-6"${_scopeId3}><h3 class="text-lg font-semibold mb-2"${_scopeId3}>Description</h3><p class="text-grey-darken-1"${_scopeId3}>${ssrInterpolate(unref(offerDetails).description)}</p></div><div class="mb-6"${_scopeId3}>`);
                          _push4(ssrRenderComponent(VChip, {
                            color: "primary",
                            variant: "outlined"
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`${ssrInterpolate(unref(offerDetails).category)}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(unref(offerDetails).category), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(`</div><div class="d-flex gap-3"${_scopeId3}>`);
                          _push4(ssrRenderComponent(VBtn, {
                            color: "black",
                            size: "large",
                            "prepend-icon": "mdi-cart",
                            class: "flex-grow-1",
                            onClick: handleAddToCart
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(` Add to Cart `);
                              } else {
                                return [
                                  createTextVNode(" Add to Cart ")
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(VBtn, {
                            color: "grey-lighten-2",
                            size: "large",
                            icon: "mdi-share-variant"
                          }, null, _parent4, _scopeId3));
                          _push4(`</div>`);
                        } else {
                          return [
                            createVNode("h1", { class: "text-3xl font-bold mb-4" }, toDisplayString(unref(offerDetails).title), 1),
                            unref(offerDetails).rating ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "d-flex align-center mb-4"
                            }, [
                              createVNode(VRating, {
                                "model-value": unref(offerDetails).rating.rate,
                                color: "amber",
                                density: "compact",
                                "half-increments": "",
                                readonly: "",
                                size: "small"
                              }, null, 8, ["model-value"]),
                              createVNode("span", { class: "text-grey ms-2" }, "(" + toDisplayString(unref(offerDetails).rating.count) + " reviews)", 1)
                            ])) : createCommentVNode("", true),
                            createVNode("div", { class: "mb-6" }, [
                              createVNode("span", { class: "text-4xl font-bold" }, "AED " + toDisplayString(unref(offerDetails).price), 1)
                            ]),
                            createVNode("div", { class: "mb-6" }, [
                              createVNode("h3", { class: "text-lg font-semibold mb-2" }, "Description"),
                              createVNode("p", { class: "text-grey-darken-1" }, toDisplayString(unref(offerDetails).description), 1)
                            ]),
                            createVNode("div", { class: "mb-6" }, [
                              createVNode(VChip, {
                                color: "primary",
                                variant: "outlined"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(offerDetails).category), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            createVNode("div", { class: "d-flex gap-3" }, [
                              createVNode(VBtn, {
                                color: "black",
                                size: "large",
                                "prepend-icon": "mdi-cart",
                                class: "flex-grow-1",
                                onClick: handleAddToCart
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(" Add to Cart ")
                                ]),
                                _: 1
                              }),
                              createVNode(VBtn, {
                                color: "grey-lighten-2",
                                size: "large",
                                icon: "mdi-share-variant"
                              })
                            ])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(VCol, {
                        cols: "12",
                        md: "6"
                      }, {
                        default: withCtx(() => [
                          createVNode(VCard, { class: "pa-4" }, {
                            default: withCtx(() => [
                              createVNode(VImg, {
                                src: unref(offerDetails).image,
                                "aspect-ratio": "1",
                                contain: ""
                              }, null, 8, ["src"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(VCol, {
                        cols: "12",
                        md: "6"
                      }, {
                        default: withCtx(() => [
                          createVNode("h1", { class: "text-3xl font-bold mb-4" }, toDisplayString(unref(offerDetails).title), 1),
                          unref(offerDetails).rating ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "d-flex align-center mb-4"
                          }, [
                            createVNode(VRating, {
                              "model-value": unref(offerDetails).rating.rate,
                              color: "amber",
                              density: "compact",
                              "half-increments": "",
                              readonly: "",
                              size: "small"
                            }, null, 8, ["model-value"]),
                            createVNode("span", { class: "text-grey ms-2" }, "(" + toDisplayString(unref(offerDetails).rating.count) + " reviews)", 1)
                          ])) : createCommentVNode("", true),
                          createVNode("div", { class: "mb-6" }, [
                            createVNode("span", { class: "text-4xl font-bold" }, "AED " + toDisplayString(unref(offerDetails).price), 1)
                          ]),
                          createVNode("div", { class: "mb-6" }, [
                            createVNode("h3", { class: "text-lg font-semibold mb-2" }, "Description"),
                            createVNode("p", { class: "text-grey-darken-1" }, toDisplayString(unref(offerDetails).description), 1)
                          ]),
                          createVNode("div", { class: "mb-6" }, [
                            createVNode(VChip, {
                              color: "primary",
                              variant: "outlined"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(offerDetails).category), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          createVNode("div", { class: "d-flex gap-3" }, [
                            createVNode(VBtn, {
                              color: "black",
                              size: "large",
                              "prepend-icon": "mdi-cart",
                              class: "flex-grow-1",
                              onClick: handleAddToCart
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Add to Cart ")
                              ]),
                              _: 1
                            }),
                            createVNode(VBtn, {
                              color: "grey-lighten-2",
                              size: "large",
                              icon: "mdi-share-variant"
                            })
                          ])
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
                      md: "6"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VSkeletonLoader, { type: "image" }, null, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VSkeletonLoader, { type: "image" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(VCol, {
                      cols: "12",
                      md: "6"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(VSkeletonLoader, { type: "article" }, null, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(VSkeletonLoader, { type: "article" })
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(VCol, {
                        cols: "12",
                        md: "6"
                      }, {
                        default: withCtx(() => [
                          createVNode(VSkeletonLoader, { type: "image" })
                        ]),
                        _: 1
                      }),
                      createVNode(VCol, {
                        cols: "12",
                        md: "6"
                      }, {
                        default: withCtx(() => [
                          createVNode(VSkeletonLoader, { type: "article" })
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
              unref(loading) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "d-flex flex-column justify-center align-center",
                style: { "min-height": "400px" }
              }, [
                createVNode(VProgressCircular, {
                  indeterminate: "",
                  color: "primary",
                  size: "64"
                }),
                createVNode("p", { class: "text-h6 mt-4 text-primary" }, "Loading...")
              ])) : unref(offerDetails) ? (openBlock(), createBlock(VRow, { key: 1 }, {
                default: withCtx(() => [
                  createVNode(VCol, {
                    cols: "12",
                    md: "6"
                  }, {
                    default: withCtx(() => [
                      createVNode(VCard, { class: "pa-4" }, {
                        default: withCtx(() => [
                          createVNode(VImg, {
                            src: unref(offerDetails).image,
                            "aspect-ratio": "1",
                            contain: ""
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(VCol, {
                    cols: "12",
                    md: "6"
                  }, {
                    default: withCtx(() => [
                      createVNode("h1", { class: "text-3xl font-bold mb-4" }, toDisplayString(unref(offerDetails).title), 1),
                      unref(offerDetails).rating ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "d-flex align-center mb-4"
                      }, [
                        createVNode(VRating, {
                          "model-value": unref(offerDetails).rating.rate,
                          color: "amber",
                          density: "compact",
                          "half-increments": "",
                          readonly: "",
                          size: "small"
                        }, null, 8, ["model-value"]),
                        createVNode("span", { class: "text-grey ms-2" }, "(" + toDisplayString(unref(offerDetails).rating.count) + " reviews)", 1)
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "mb-6" }, [
                        createVNode("span", { class: "text-4xl font-bold" }, "AED " + toDisplayString(unref(offerDetails).price), 1)
                      ]),
                      createVNode("div", { class: "mb-6" }, [
                        createVNode("h3", { class: "text-lg font-semibold mb-2" }, "Description"),
                        createVNode("p", { class: "text-grey-darken-1" }, toDisplayString(unref(offerDetails).description), 1)
                      ]),
                      createVNode("div", { class: "mb-6" }, [
                        createVNode(VChip, {
                          color: "primary",
                          variant: "outlined"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(offerDetails).category), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      createVNode("div", { class: "d-flex gap-3" }, [
                        createVNode(VBtn, {
                          color: "black",
                          size: "large",
                          "prepend-icon": "mdi-cart",
                          class: "flex-grow-1",
                          onClick: handleAddToCart
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Add to Cart ")
                          ]),
                          _: 1
                        }),
                        createVNode(VBtn, {
                          color: "grey-lighten-2",
                          size: "large",
                          icon: "mdi-share-variant"
                        })
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : (openBlock(), createBlock(VRow, { key: 2 }, {
                default: withCtx(() => [
                  createVNode(VCol, {
                    cols: "12",
                    md: "6"
                  }, {
                    default: withCtx(() => [
                      createVNode(VSkeletonLoader, { type: "image" })
                    ]),
                    _: 1
                  }),
                  createVNode(VCol, {
                    cols: "12",
                    md: "6"
                  }, {
                    default: withCtx(() => [
                      createVNode(VSkeletonLoader, { type: "article" })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/specialOffer/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-CenHRRy2.mjs.map
