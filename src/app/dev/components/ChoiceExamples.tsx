"use client";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@kit/Select";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "@kit/Combobox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@kit/Tabs";
import { Toggle } from "@kit/Toggle";
import { ToggleGroup, ToggleGroupItem } from "@kit/ToggleGroup";
const cities = ["چابهار", "کنارک"];
function renderCity(city: string) {
  return (
    <ComboboxItem key={city} value={city}>
      {city}
    </ComboboxItem>
  );
}
export function ChoiceExamples() {
  return (
    <div className="grid gap-theme-md">
      <Select defaultValue="چابهار">
        <SelectTrigger aria-label="شهر">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="چابهار">چابهار</SelectItem>
            <SelectItem value="کنارک">کنارک</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Combobox items={cities}>
        <ComboboxInput aria-label="جستجوی شهر" placeholder="جستجوی شهر" />
        <ComboboxContent>
          <ComboboxEmpty>شهری پیدا نشد</ComboboxEmpty>
          <ComboboxList>{renderCity}</ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">امروز</TabsTrigger>
          <TabsTrigger value="later">آینده</TabsTrigger>
        </TabsList>
        <TabsContent value="today">سفرهای امروز</TabsContent>
        <TabsContent value="later">سفرهای برنامه‌ریزی‌شده</TabsContent>
      </Tabs>
      <Toggle>علاقه‌مندی</Toggle>
      <ToggleGroup aria-label="نوع سفر">
        <ToggleGroupItem value="standard">عادی</ToggleGroupItem>
        <ToggleGroupItem value="hourly">ساعتی</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
