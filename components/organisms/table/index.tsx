"use client";

import { useState } from "react";

import { useTable } from "@/hooks";
import { useLayout } from "@/providers";
import { Button, Dropdown, Icon, Text, View } from "@/components";

import type { JSX } from "react";

const Table = ({ title, cols, data, sortBy = [] }: any): JSX.Element => {
  const { t } = useLayout();
  const [selected, setSelected] = useState(sortBy[0]);
  const {
    currentPage,
    deleteItem,
    paginate,
    search,
    sortData,
    totalPages,
    nextPage,
    prevPage,
    startIndex,
    endIndex,
    totalData,
  } = useTable(data, 10);

  return (
    <View className="box">
      <View className="flex flex-wrap gap-3 justify-between items-center bb-dashed mb-6 pb-6">
        <Text type="p" className="font-medium">
          {title}
        </Text>
        <View className="flex items-center gap-4 lg:gap-8 xl:gap-10">
          {/* <form className="bg-primary/5 dark:bg-bg3 hidden md:flex gap-3 rounded-[30px] border border-transparent focus-within:border-primary px-3 xxl:px-5 items-center justify-between max-w-[250px] w-full">
            <input placeholder="Search" className="bg-transparent py-2 text-sm focus:outline-none w-full" />
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tabler-icon tabler-icon-search">
                <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0">
                </path>
                <path d="M21 21l-6 -6">
                </path>
              </svg>
            </button>
          </form> */}
          <View className="flex items-center shrink-0 gap-2">

            <Dropdown
              items={sortBy.map((item: string) => t(item))}
              onSelect={(item) => setSelected(item)}
            >
              <Text type="p" className="text-xs sm:text-sm">
                Ordenar por:
            </Text>
            </Dropdown>

            {/* <View className="relative">
              <View className="border text-xs select-none cursor-pointer border-n30 dark:border-n500 flex gap-2 justify-between items-center rounded-[30px] px-3 py-1.5 sm:px-4 sm:py-2  min-w-max sm:min-w-[140px] bg-primary/5 dark:bg-bg3 ">
                Name{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="duration-300 false"
                >
                  <path d="M6 9l6 6l6 -6"></path>
                </svg>
              </View>
              <ul className="absolute flex-col z-20 rounded-md min-w-max sm:min-w-[140px] top-full max-h-40 overflow-y-auto ltr:right-0 rtl:left-0 border duration-300 origin-top bg-n0 dark:bg-bg4 shadow-md border-n30 p-1 rounded-md dark:border-n500 opacity-0 scale-0 invisible">
                <li className="px-4 py-2 text-xs cursor-pointer hover:text-primary rounded-md duration-300 bg-primary text-n0 hover:!text-n0">
                  Name
                </li>
                <li className="px-4 py-2 text-xs cursor-pointer hover:text-primary rounded-md duration-300 false">
                  Price
                </li>
                <li className="px-4 py-2 text-xs cursor-pointer hover:text-primary rounded-md duration-300 false">
                  Rating
                </li>
              </ul>
            </View> */}
          </View>
        </View>
      </View>
      <View className="overflow-x-auto mb-6 pb-6 bb-dashed">
        <View type="table" className="w-full whitespace-nowrap">
          <View type="thead">
            <View type="tr" className="bg-primary/5 dark:bg-bg3 font-semibold">
              {cols.map((col: string) => (
                <View type="td" className="p-5 pl-6" key={col}>
                  <View className="flex items-center gap-1 cursor-pointer select-none">
                    {t(col)}
                    <Icon name="up-down" className="ml-2" />
                  </View>
                </View>
              ))}
              {/*  <View type="td" className="p-5 text-center">Action</View> */}
            </View>
          </View>
          <View type="tbody">
            {data.map((item: any) => (
              <View
                type="tr"
                className="even:bg-primary/5 even:dark:bg-bg3"
                key={item.id}
              >
                {Object.keys(item).map((key: string) => (
                  <View type="td" className="py-2 px-3 pl-6" key={key}>
                    {item[key]}
                  </View>
                ))}
              </View>
            ))}
          </View>
        </View>
      </View>
      {data.length > 10 && (
        <View className="flex col-span-12 gap-4 sm:justify-between justify-center items-center flex-wrap">
          <Text type="p">Showing 1 to 10 of {data.length} entries</Text>
          <View
            type="ul"
            className="flex gap-2 md:gap-3 flex-wrap md:font-semibold items-center"
          >
            {Array.from({ length: totalPages }).map((_, i: number) => (
              <View type="li" key={`page_${i + 1}`}>
                <Button
                  action={() => paginate(i + 1)}
                  className="hover:bg-primary disabled:hover:bg-transparent disabled:hover:text-primary text-primary rtl:rotate-180 disabled:cursor-not-allowed hover:text-n0 border md:w-10 duration-300 md:h-10 w-8 h-8 flex items-center rounded-full justify-center border-primary"
                >
                  {i + 1}
                </Button>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default Table;
