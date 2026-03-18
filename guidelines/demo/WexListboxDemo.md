# WexListbox Demo

This file contains the implementation examples for the WexListbox component.

```tsx
import * as React from "react";
import { WexListbox, type ListboxOptionData } from "@wex/components-react/form-inputs";

const cities: ListboxOptionData[] = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi" },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx" },
  { label: "San Diego", value: "sd" },
];

const citiesWithDisabled: ListboxOptionData[] = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi", disabled: true },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx", disabled: true },
  { label: "San Diego", value: "sd" },
];

const groupedCities: ListboxOptionData[] = [
  { label: "New York", value: "ny", group: "East Coast" },
  { label: "Boston", value: "bos", group: "East Coast" },
  { label: "Miami", value: "mia", group: "East Coast" },
  { label: "Los Angeles", value: "la", group: "West Coast" },
  { label: "San Francisco", value: "sf", group: "West Coast" },
  { label: "Seattle", value: "sea", group: "West Coast" },
  { label: "Chicago", value: "chi", group: "Midwest" },
  { label: "Detroit", value: "det", group: "Midwest" },
];

export default function WexListboxDemo() {
  const [singleValue, setSingleValue] = React.useState<string | null>(null);
  const [multiValue, setMultiValue] = React.useState<string[]>([]);
  const [checkmarkValue, setCheckmarkValue] = React.useState<string | null>(null);
  const [checkboxValue, setCheckboxValue] = React.useState<string[]>([]);
  const [selectAllValue, setSelectAllValue] = React.useState<string[]>([]);
  const [filterValue, setFilterValue] = React.useState<string | null>(null);
  const [groupedValue, setGroupedValue] = React.useState<string | null>(null);
  const [disabledOptionsValue, setDisabledOptionsValue] = React.useState<string | null>(null);
  const [invalidValue, setInvalidValue] = React.useState<string | null>(null);

  return (
    <>
      {/* OVERVIEW - SINGLE SELECTION */}
      <WexListbox
        options={cities}
        value={singleValue}
        onValueChange={(val) => setSingleValue(val as string)}
        aria-label="Select a city"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {singleValue || "(none)"}
      </p>

      {/* SINGLE WITH CHECKMARK */}
      <WexListbox
        options={cities}
        value={checkmarkValue}
        onValueChange={(val) => setCheckmarkValue(val as string)}
        checkmark
        aria-label="Choose city with checkmark"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {checkmarkValue || "(none)"}
      </p>

      {/* MULTIPLE SELECTION */}
      <WexListbox
        options={cities}
        value={multiValue}
        onValueChange={(val) => setMultiValue(val as string[])}
        multiple
        aria-label="Select multiple cities"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {multiValue.length > 0 ? multiValue.join(", ") : "(none)"}
      </p>

      {/* MULTIPLE WITH CHECKBOXES */}
      <WexListbox
        options={cities}
        value={checkboxValue}
        onValueChange={(val) => setCheckboxValue(val as string[])}
        multiple
        checkbox
        aria-label="Select cities with checkboxes"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {checkboxValue.length > 0 ? checkboxValue.join(", ") : "(none)"}
      </p>

      {/* MULTIPLE WITH SELECT ALL */}
      <WexListbox
        options={cities}
        value={selectAllValue}
        onValueChange={(val) => setSelectAllValue(val as string[])}
        multiple
        checkbox
        aria-label="Select cities with select all"
      >
        <WexListbox.SelectAll />
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {selectAllValue.length > 0 ? selectAllValue.join(", ") : "(none)"}
      </p>

      {/* FILTER */}
      <WexListbox
        options={cities}
        value={filterValue}
        onValueChange={(val) => setFilterValue(val as string)}
        checkmark
        aria-label="Search and select city"
      >
        <WexListbox.Header>
          <WexListbox.Filter placeholder="Search city..." />
        </WexListbox.Header>
        <WexListbox.Options />
        <WexListbox.Empty>No cities found</WexListbox.Empty>
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {filterValue || "(none)"}
      </p>

      {/* GROUPED OPTIONS */}
      <WexListbox
        options={groupedCities}
        value={groupedValue}
        onValueChange={(val) => setGroupedValue(val as string)}
        checkmark
        aria-label="Select city by region"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Selected: {groupedValue || "(none)"}
      </p>

      {/* DISABLED OPTIONS */}
      <WexListbox
        options={citiesWithDisabled}
        value={disabledOptionsValue}
        onValueChange={(val) => setDisabledOptionsValue(val as string)}
        checkmark
        aria-label="Select city with disabled options"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Chicago and Phoenix are disabled
      </p>

      {/* DISABLED LISTBOX */}
      <WexListbox
        options={cities}
        value="ny"
        onValueChange={() => {}}
        disabled
        aria-label="Disabled listbox"
      >
        <WexListbox.Options />
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Entire listbox is disabled
      </p>

      {/* INVALID STATE */}
      <WexListbox
        options={cities}
        value={invalidValue}
        onValueChange={(val) => setInvalidValue(val as string)}
        invalid={!invalidValue}
        aria-label="Required city selection"
        aria-invalid={!invalidValue}
      >
        <WexListbox.Options />
      </WexListbox>
      {!invalidValue && (
        <p className="text-xs text-destructive dark:text-red-400">Please select a city</p>
      )}

      {/* MANUAL OPTIONS */}
      <WexListbox
        value={singleValue}
        onValueChange={(val) => setSingleValue(val as string)}
        checkmark
        aria-label="Choose option"
      >
        <WexListbox.Options>
          <WexListbox.Option uKey="opt1">Option One</WexListbox.Option>
          <WexListbox.Option uKey="opt2">Option Two</WexListbox.Option>
          <WexListbox.Option uKey="opt3" disabled>Option Three (disabled)</WexListbox.Option>
          <WexListbox.Option uKey="opt4">Option Four</WexListbox.Option>
        </WexListbox.Options>
      </WexListbox>
      <p className="text-xs text-muted-foreground">
        Using manual options with uKey
      </p>
    </>
  );
}
```
