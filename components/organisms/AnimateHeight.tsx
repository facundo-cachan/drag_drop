"use client";

import { CSSProperties, forwardRef, useEffect, useRef, useState } from "react";

import { View } from "@/components";

import type { HTMLAttributes, RefObject } from "react";

export type Height = "auto" | number | `${number}%`;
type Timeout = ReturnType<typeof setTimeout>;
type Overflow = "auto" | "visible" | "hidden" | undefined;
type AnimationStateClasses = {
  animating: string;
  animatingUp: string;
  animatingDown: string;
  animatingToHeightZero: string;
  animatingToHeightAuto: string;
  animatingToHeightSpecific: string;
  static: string;
  staticHeightZero: string;
  staticHeightAuto: string;
  staticHeightSpecific: string;
};

// ------------------ Helpers

const isNumber = (n: string) => {
  const number = Number.parseFloat(n);
  return !Number.isNaN(number) && Number.isFinite(number);
}

const isPercentage = (height: Height) => {
  // Percentage height
  return (
    typeof height === "string" &&
    height.endsWith("%") &&
    isNumber(height.slice(0, -1))
  );
}

const hideContent = (
  element: HTMLDivElement | null,
  height: Height,
  disableDisplayNone: boolean,
) => {
  // Check for element?.style is added cause this would fail in tests (react-test-renderer)
  // Read more here: https://github.com/Stanko/react-animate-height/issues/17
  if (
    height === 0 &&
    !disableDisplayNone &&
    element?.style &&
    element?.children.length > 0
  ) {
    element.style.display = "none";
  }
}

const showContent = (element: HTMLDivElement | null, height: Height) => {
  // Check for element?.style is added cause this would fail in tests (react-test-renderer)
  // Read more here: https://github.com/Stanko/react-animate-height/issues/17
  if (height === 0 && element?.style) {
    element.style.display = "";
  }
}

const ANIMATION_STATE_CLASSES: AnimationStateClasses = {
  animating: "rah-animating",
  animatingUp: "rah-animating--up",
  animatingDown: "rah-animating--down",
  animatingToHeightZero: "rah-animating--to-height-zero",
  animatingToHeightAuto: "rah-animating--to-height-auto",
  animatingToHeightSpecific: "rah-animating--to-height-specific",
  static: "rah-static",
  staticHeightZero: "rah-static--height-zero",
  staticHeightAuto: "rah-static--height-auto",
  staticHeightSpecific: "rah-static--height-specific",
};

const getStaticStateClasses = (
  animationStateClasses: AnimationStateClasses,
  height: Height,
) => {
  return [
    animationStateClasses.static,
    height === 0 && animationStateClasses.staticHeightZero,
    typeof height === "number" && height > 0
      ? animationStateClasses.staticHeightSpecific
      : null,
    height === "auto" && animationStateClasses.staticHeightAuto,
  ]
    .filter(Boolean)
    .join(" ");
}

const getInitialState = (height: Height): {
  initHeight: Height;
  initOverflow: Overflow;
} => {
  let initHeight: Height = height;
  let initOverflow: Overflow = "visible";

  if (typeof height === "number") {
    // Reset negative height to 0
    initHeight = Math.max(0, height);
    initOverflow = "hidden";
  } else if (isPercentage(initHeight)) {
    // If value is string "0%" make sure we convert it to number 0
    initHeight = height === "0%" ? 0 : height;
    initOverflow = "hidden";
  }

  return { initHeight, initOverflow };
}

const getUpdateValues = (
  height: Height,
  contentHeight: number,
  prevHeight: Height,
): {
  newHeight: Height;
  timeoutHeight: Height;
  timeoutOverflow: Overflow;
} => {
  let newHeight: Height;
  let timeoutHeight: Height;
  let timeoutOverflow: Overflow = "hidden";

  if (typeof height === "number") {
    // Reset negative height to 0
    newHeight = Math.max(0, height);
    timeoutHeight = newHeight;
  } else if (isPercentage(height)) {
    // If value is string "0%" make sure we convert it to number 0
    newHeight = height === "0%" ? 0 : height;
    timeoutHeight = newHeight;
  } else {
    // If not, animate to content height
    // and then reset to auto
    newHeight = contentHeight;
    timeoutHeight = "auto";
    timeoutOverflow = undefined;
  }

  if (prevHeight === "auto") {
    // This is the height to be animated to
    timeoutHeight = newHeight;

    // If previous height was 'auto'
    // set starting height explicitly to be able to use transition
    newHeight = contentHeight;
  }

  return { newHeight, timeoutHeight, timeoutOverflow };
}

const getAnimatingStateClasses = (
  stateClasses: AnimationStateClasses,
  prevHeight: Height,
  height: Height,
  timeoutHeight: Height,
): string => {
  return [
    stateClasses.animating,
    (prevHeight === "auto" || (typeof height === "number" && height < (prevHeight as number))) &&
    stateClasses.animatingUp,
    (height === "auto" || (typeof height === "number" && height > (prevHeight as number))) &&
    stateClasses.animatingDown,
    timeoutHeight === 0 && stateClasses.animatingToHeightZero,
    timeoutHeight === "auto" && stateClasses.animatingToHeightAuto,
    typeof timeoutHeight === "number" && timeoutHeight > 0
      ? stateClasses.animatingToHeightSpecific
      : null,
  ]
    .filter(Boolean)
    .join(" ");
}

// ------------------ Component

const propsToOmitFromDiv: (keyof AnimateHeightProps)[] = [
  "animateOpacity",
  "animationStateClasses",
  "applyInlineTransitions",
  "children",
  "className",
  "contentClassName",
  "contentRef",
  "delay",
  "duration",
  "easing",
  "height",
  "onHeightAnimationEnd",
  "onHeightAnimationStart",
  "style",
  "disableDisplayNone",
];

// display and height are set by the component itself, therefore ignored
type OmitCSSProperties = "display" | "height";

export interface AnimateHeightProps
  extends HTMLAttributes<HTMLDivElement> {
  animateOpacity?: boolean;
  animationStateClasses?: AnimationStateClasses;
  applyInlineTransitions?: boolean;
  contentClassName?: string;
  contentRef?: RefObject<HTMLDivElement | null>;
  delay?: number;
  disableDisplayNone?: boolean;
  duration?: number;
  easing?: string;
  height: Height;
  onHeightAnimationEnd?: (newHeight: Height) => any;
  onHeightAnimationStart?: (newHeight: Height) => any;
  style?: Omit<CSSProperties, OmitCSSProperties>;
}

const AnimateHeight = forwardRef<HTMLDivElement, AnimateHeightProps>(
  (componentProps, ref) => {
    // const AnimateHeight = forwardRef((componentProps: AnimateHeightProps, ref) => {
    // const AnimateHeight: FC<AnimateHeightProps> = (componentProps) => {
    const {
      animateOpacity = false,
      animationStateClasses = {},
      applyInlineTransitions = true,
      children,
      className = "",
      contentClassName,
      delay: userDelay = 0,
      disableDisplayNone = false,
      duration: userDuration = 500,
      easing = "ease",
      height,
      onHeightAnimationEnd,
      onHeightAnimationStart,
      style,
      contentRef,
    } = componentProps;

    const divProps = { ...componentProps };
    propsToOmitFromDiv.forEach((propKey) => {
      delete divProps[propKey];
    });

    // ------------------ Initialization
    const prevHeight = useRef<Height>(height);
    const contentElement = useRef<HTMLDivElement | null>(null);

    const animationClassesTimeoutID = useRef<Timeout | undefined>(undefined);
    const timeoutID = useRef<Timeout | undefined>(undefined);

    const stateClasses = useRef<AnimationStateClasses>({
      ...ANIMATION_STATE_CLASSES,
      ...animationStateClasses,
    });

    const isBrowser = typeof globalThis !== "undefined";

    const prefersReducedMotion = useRef<boolean>(
      isBrowser && globalThis.matchMedia
        ? globalThis.matchMedia("(prefers-reduced-motion)").matches
        : false,
    );

    const delay = prefersReducedMotion.current ? 0 : userDelay;
    const duration = prefersReducedMotion.current ? 0 : userDuration;

    const { initHeight, initOverflow } = getInitialState(height);

    const [currentHeight, setCurrentHeight] = useState<Height>(initHeight);
    const [overflow, setOverflow] = useState<Overflow>(initOverflow);
    const [useTransitions, setUseTransitions] = useState<boolean>(false);
    const [animationStateClassNames, setAnimationStateClassNames] =
      useState<string>(getStaticStateClasses(stateClasses.current, height));

    // ------------------ Did mount
    useEffect(() => {
      // Hide content if height is 0 (to prevent tabbing into it)
      hideContent(contentElement.current, currentHeight, disableDisplayNone);

      // This should be explicitly run only on mount
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ------------------ Height update
    useEffect(() => {
      if (height !== prevHeight.current && contentElement.current) {
        showContent(contentElement.current, prevHeight.current);

        // Cache content height
        contentElement.current.style.overflow = "hidden";
        const contentHeight = contentElement.current.offsetHeight;
        contentElement.current.style.overflow = "";

        // set total animation time
        const totalDuration = duration + delay;

        const { newHeight, timeoutHeight, timeoutOverflow } = getUpdateValues(
          height,
          contentHeight,
          prevHeight.current,
        );

        const isCurrentHeightAuto = prevHeight.current === "auto";

        // Animation classes
        const newAnimationStateClassNames = getAnimatingStateClasses(
          stateClasses.current,
          prevHeight.current,
          height,
          timeoutHeight,
        );

        // Animation classes to be put after animation is complete
        const timeoutAnimationStateClasses = getStaticStateClasses(
          stateClasses.current,
          timeoutHeight,
        );

        // Set starting height and animating classes
        // When animating from 'auto' we first need to set fixed height
        // that change should be animated
        setCurrentHeight(newHeight);
        setOverflow("hidden");
        setUseTransitions(!isCurrentHeightAuto);
        setAnimationStateClassNames(newAnimationStateClassNames);

        // Clear timeouts
        clearTimeout(timeoutID.current as Timeout);
        clearTimeout(animationClassesTimeoutID.current as Timeout);

        if (isCurrentHeightAuto) {
          // When animating from 'auto' we use a short timeout to start animation
          // after setting fixed height above

          // Short timeout to allow rendering of the initial animation state first
          timeoutID.current = setTimeout(() => {
            setCurrentHeight(timeoutHeight);
            setOverflow(timeoutOverflow);
            setUseTransitions(true);

            // ANIMATION STARTS, run a callback if it exists
            onHeightAnimationStart?.(timeoutHeight);
          }, 50);

          // Set static classes and remove transitions when animation ends // Expected 1 arguments, but got 0.
          animationClassesTimeoutID.current = setTimeout(() => {
            setUseTransitions(false);
            setAnimationStateClassNames(timeoutAnimationStateClasses);

            // ANIMATION ENDS
            // Hide content if height is 0 (to prevent tabbing into it)
            hideContent(
              contentElement.current,
              timeoutHeight,
              disableDisplayNone,
            );
            // Run a callback if it exists
            onHeightAnimationEnd?.(timeoutHeight);
          }, totalDuration);
        } else {
          // ANIMATION STARTS, run a callback if it exists
          onHeightAnimationStart?.(newHeight);

          // Set end height, classes and remove transitions when animation is complete
          timeoutID.current = setTimeout(() => { // Expected 1 arguments, but got 0.
            setCurrentHeight(timeoutHeight);
            setOverflow(timeoutOverflow);
            setUseTransitions(false);
            setAnimationStateClassNames(timeoutAnimationStateClasses);

            // ANIMATION ENDS
            // If height is auto, don't hide the content
            // (case when element is empty, therefore height is 0)
            if (height !== "auto") {
              // Hide content if height is 0 (to prevent tabbing into it)
              hideContent(
                contentElement.current,
                newHeight,
                disableDisplayNone,
              ); // TODO solve newHeight = 0
            }
            // Run a callback if it exists
            onHeightAnimationEnd?.(newHeight);
          }, totalDuration);
        }
      }

      prevHeight.current = height;

      return () => {
        clearTimeout(timeoutID.current as Timeout);
        clearTimeout(animationClassesTimeoutID.current as Timeout);
      };

      // This should be explicitly run only on height change
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [height]);

    // ------------------ Render

    const componentStyle: CSSProperties = {
      ...style,
      height: currentHeight,
      overflow: overflow || style?.overflow,
    };

    if (useTransitions && applyInlineTransitions) {
      componentStyle.transition = `height ${duration}ms ${easing} ${delay}ms`;

      // Include transition passed through styles
      if (style?.transition) {
        componentStyle.transition = `${style.transition}, ${componentStyle.transition}`;
      }

      // Add webkit vendor prefix still used by opera, blackberry...
      componentStyle.WebkitTransition = componentStyle.transition;
    }

    const contentStyle: CSSProperties = {};

    if (animateOpacity) {
      contentStyle.transition = `opacity ${duration}ms ${easing} ${delay}ms`;
      // Add webkit vendor prefix still used by opera, blackberry...
      contentStyle.WebkitTransition = contentStyle.transition;

      if (currentHeight === 0) {
        contentStyle.opacity = 0;
      }
    }

    // Check if user passed aria-hidden prop
    const hasAriaHiddenProp = divProps["aria-hidden"] !== undefined;
    const ariaHidden = hasAriaHiddenProp
      ? divProps["aria-hidden"]
      : height === 0;

    return (
      <View
        {...divProps}
        aria-hidden={ariaHidden}
        className={`${animationStateClassNames} ${className}`}
        style={componentStyle}
        ref={ref}
      >
        <View
          className={contentClassName}
          style={contentStyle}
          ref={(el: HTMLDivElement) => {
            contentElement.current = el;

            if (contentRef) {
              contentRef.current = el;
            }
          }}
        >
          {children}
        </View>
      </View>
    );
  },
);

export default AnimateHeight;
