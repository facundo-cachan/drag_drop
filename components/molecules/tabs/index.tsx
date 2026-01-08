"use client";

/**
 * @name Tabs
 * @description Flexible Tabs component for Next.js with state management and Tailwind support.
 * @constructor
 * @param {TabsProps} props - Component properties.
 * @returns {JSX.Element} The rendered Tabs component.
 */

import { useState } from "react";
import { Button, View } from "@/components";

import type { JSX } from "react";
import type { TabsProps } from "@/components/types";

const Tabs = ({
  items,
  defaultActiveTab,
  onTabChange,
  className = "",
  tabListClassName = "border-b border-gray-200",
  contentClassName = "py-4",
}: TabsProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState(
    defaultActiveTab || (items.length > 0 ? items[0].id : ""),
  );

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (onTabChange) {
      onTabChange(id);
    }
  };

  return (
    <View className={`w-full ${className}`}>
      <View className={tabListClassName}>
        <View type="nav" className={`grid grid-cols-${items.length}`} aria-label="Tabs">
          {items.map((tab) => (
            <Button role="tab" key={tab.id} disabled={tab.disabled}
              action={() => !tab.disabled && handleTabClick(tab.id)}
              className={`
                ${activeTab === tab.id ? 'tab-active' : 'tab'}
                ${tab.disabled ? "tab-disabled" : "cursor-pointer"}
              `}
              aria-current={activeTab === tab.id ? "page" : "false"}
              aria-controls={tab.id}
              aria-selected={activeTab === tab.id}
            >
              {tab.label}
            </Button>
          ))}
        </View>
      </View>
      <View className={contentClassName} role="tabpanel" aria-labelledby={activeTab}>
        {items.find((tab) => tab.id === activeTab)?.content}
      </View>
    </View>
  );
};

export default Tabs;
