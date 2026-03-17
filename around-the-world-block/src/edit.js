import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  InspectorControls,
  BlockControls,
} from "@wordpress/block-editor";
import {
  PanelBody,
  PanelRow,
  RangeControl,
  ColorPicker,
  TextControl,
  SelectControl,
  ToolbarGroup,
  ToolbarButton,
  Tooltip,
  __experimentalDivider as Divider,
  __experimentalUnitControl as UnitControl,
  BaseControl,
  Button,
} from "@wordpress/components";
import { useState } from "@wordpress/element";
import { rotateRight, reset } from "@wordpress/icons";

import "./editor.scss";

function SplitText({ text }) {
  const letters = text.split("");
  const total = letters.length + 1;
  return letters.map((char, i) => (
    <span key={i} style={{ "--i": i / total }} aria-hidden="true">
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

const DEFAULTS = {
  radius: 25,
  spinDuration: 25,
  speedYMod: -3,
  speedXMod: 1,
  speedZMod: 0,
  perspective: 1000,
  blur: 8,
  colorBlack: "#202126",
  colorWhite: "#ffffff",
  minHeight: 100,
  canvasWidth: "100%",
  canvasHeight: "auto",
  canvasAspectRatio: "auto",
  fontFamily: "Iosevka",
  fontWeight: 200,
};

const FONT_FAMILY_OPTIONS = [
  { label: "Iosevka", value: "Iosevka" },
  { label: "System UI", value: "system-ui" },
  { label: "Georgia", value: "Georgia" },
  { label: "Courier New", value: "Courier New" },
  { label: "Arial", value: "Arial" },
  { label: "Times New Roman", value: "Times New Roman" },
  { label: "Verdana", value: "Verdana" },
];

const ASPECT_RATIO_OPTIONS = [
  { label: __("Auto"), value: "auto" },
  { label: "1 : 1", value: "1/1" },
  { label: "4 : 3", value: "4/3" },
  { label: "16 : 9", value: "16/9" },
  { label: "21 : 9", value: "21/9" },
  { label: "3 : 4", value: "3/4" },
  { label: "9 : 16", value: "9/16" },
];

export default function Edit({ attributes, setAttributes }) {
  const {
    text, radius, spinDuration, speedYMod, speedXMod, speedZMod,
    perspective, blur, colorBlack, colorWhite, minHeight,
    canvasWidth, canvasHeight, canvasAspectRatio,
    fontFamily, fontWeight,
  } = attributes;

  const [isAnimating, setIsAnimating] = useState(true);

  // Extract opaque hex from colorWhite for the disc (strip alpha).
  // colorWhite may be hex (#fff, #ffffff, #ffffffcc) or rgba string.
  const opaqueWhite = (() => {
    const v = colorWhite || "#ffffff";
    // If it's a simple hex without alpha, use as-is
    if (/^#[0-9a-f]{3,6}$/i.test(v)) return v;
    // 8-digit hex (#rrggbbaa) → strip last 2
    if (/^#[0-9a-f]{8}$/i.test(v)) return v.slice(0, 7);
    // rgba(r, g, b, a) → extract rgb
    const m = v.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (m) {
      const hex = (c) => parseInt(c, 10).toString(16).padStart(2, "0");
      return `#${hex(m[1])}${hex(m[2])}${hex(m[3])}`;
    }
    return v;
  })();

  const blockProps = useBlockProps({
    className: "around-the-world-block",
    style: {
      "--radius": `${radius}vmin`,
      "--radius-text": `calc(${radius}vmin + 7vmin)`,
      "--blur": `${blur}px`,
      "--spinDuration": `${spinDuration}s`,
      "--speedYMod": speedYMod,
      "--speedXMod": speedXMod,
      "--speedZMod": speedZMod,
      "--perspective": `${perspective}px`,
      "--c-black": colorBlack,
      "--c-white": colorWhite,
      "--c-white-opaque": opaqueWhite,
      "--c-bg": colorWhite,
      "--c-onBg": colorBlack,
      "--c-line": colorBlack,
      "--atw-font-family": `"${fontFamily}", ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace`,
      "--atw-font-weight": fontWeight,
      perspective: `${perspective}px`,
      minHeight: `${minHeight}vh`,
      width: canvasWidth,
      height: canvasHeight !== "auto" ? canvasHeight : undefined,
      aspectRatio: canvasAspectRatio !== "auto" ? canvasAspectRatio : undefined,
      overflow: "hidden",
    },
  });

  return (
    <>
      <BlockControls>
        <ToolbarGroup>
          <Tooltip
            text={isAnimating
              ? __("Pause animation")
              : __("Play animation")}
          >
            <ToolbarButton
              icon={rotateRight}
              label={isAnimating ? __("Pause") : __("Play")}
              isActive={isAnimating}
              onClick={() => setIsAnimating((v) => !v)}
            />
          </Tooltip>
          <Tooltip text={__("Reset all settings")}>
            <ToolbarButton
              icon={reset}
              label={__("Reset")}
              onClick={() => setAttributes({ ...DEFAULTS })}
            />
          </Tooltip>
        </ToolbarGroup>
      </BlockControls>

      <InspectorControls>
        <PanelBody title={__("Text")} initialOpen>
          <TextControl
            label={__("Spinning text")}
            value={text}
            onChange={(val) => setAttributes({ text: val })}
          />
          <SelectControl
            label={__("Font family")}
            value={fontFamily}
            options={FONT_FAMILY_OPTIONS}
            onChange={(val) => setAttributes({ fontFamily: val })}
          />
          <RangeControl
            label={__("Font weight")}
            value={fontWeight}
            onChange={(val) => setAttributes({ fontWeight: val })}
            min={100}
            max={900}
            step={100}
          />
        </PanelBody>

        <PanelBody title={__("Canvas size")} initialOpen>
          <UnitControl
            label={__("Width")}
            value={canvasWidth}
            onChange={(val) => setAttributes({ canvasWidth: val || "100%" })}
            units={[
              { value: "%", label: "%" },
              { value: "px", label: "px" },
              { value: "vw", label: "vw" },
            ]}
          />
          <UnitControl
            label={__("Height")}
            value={canvasHeight}
            onChange={(val) => setAttributes({ canvasHeight: val || "auto" })}
            units={[
              { value: "px", label: "px" },
              { value: "vh", label: "vh" },
              { value: "%", label: "%" },
            ]}
            __next40pxDefaultSize
          />
          <SelectControl
            label={__("Aspect ratio")}
            value={canvasAspectRatio}
            options={ASPECT_RATIO_OPTIONS}
            onChange={(val) => setAttributes({ canvasAspectRatio: val })}
            help={__("Constrains the canvas proportions. Height is ignored when set.")}
          />
          <RangeControl label={__("Min height")} value={minHeight}
            onChange={(val) => setAttributes({ minHeight: val })}
            min={0} max={100} step={5}
            renderTooltipContent={(v) => `${v}vh`}
            help={__("Minimum height as viewport percentage.")}
          />
        </PanelBody>

        <PanelBody title={__("Geometry")} initialOpen>
          <RangeControl label={__("Radius")} value={radius}
            onChange={(val) => setAttributes({ radius: val })}
            min={1} max={80} step={1}
            renderTooltipContent={(v) => `${v}vmin`} />
          <RangeControl label={__("Perspective")} value={perspective}
            onChange={(val) => setAttributes({ perspective: val })}
            min={100} max={2000} step={50}
            renderTooltipContent={(v) => `${v}px`} />
        </PanelBody>

        <PanelBody title={__("Animation")} initialOpen>
          <RangeControl label={__("Spin duration")} value={spinDuration}
            onChange={(val) => setAttributes({ spinDuration: val })}
            min={1} max={100} step={1}
            renderTooltipContent={(v) => `${v}s`} />
          <RangeControl label={__("Speed Y")} value={speedYMod}
            onChange={(val) => setAttributes({ speedYMod: val })}
            min={-10} max={10} step={0.5} />
          <RangeControl label={__("Speed X")} value={speedXMod}
            onChange={(val) => setAttributes({ speedXMod: val })}
            min={-10} max={10} step={0.5} />
          <RangeControl label={__("Speed Z")} value={speedZMod}
            onChange={(val) => setAttributes({ speedZMod: val })}
            min={-10} max={10} step={0.5} />
        </PanelBody>

        <PanelBody title={__("Visual effects")} initialOpen={false}>
          <RangeControl label={__("Backdrop blur")} value={blur}
            onChange={(val) => setAttributes({ blur: val })}
            min={0} max={100} step={1}
            renderTooltipContent={(v) => `${v}px`} />
        </PanelBody>

        <PanelBody title={__("Colors")} initialOpen={false}>
          <BaseControl label={__("Background / sphere")} id="atw-color-bg">
            <ColorPicker color={colorWhite}
              onChange={(val) => setAttributes({ colorWhite: val })}
              enableAlpha />
          </BaseControl>
          <Divider />
          <BaseControl label={__("Text / border")} id="atw-color-fg">
            <ColorPicker color={colorBlack}
              onChange={(val) => setAttributes({ colorBlack: val })}
              enableAlpha={false} />
          </BaseControl>
        </PanelBody>

        <PanelBody title={__("Reset")} initialOpen={false}>
          <PanelRow>
            <Button variant="secondary" isDestructive
              onClick={() => setAttributes({ ...DEFAULTS })} icon={reset}>
              {__("Reset all to defaults")}
            </Button>
          </PanelRow>
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <div className="atw-scene">
          <div className="atw-disc" aria-hidden="true"></div>
          <h1
            className="atw-heading"
            aria-label={text}
            style={{ animationPlayState: isAnimating ? "running" : "paused" }}
          >
            <SplitText text={text} />
          </h1>
        </div>
      </div>
    </>
  );
}
