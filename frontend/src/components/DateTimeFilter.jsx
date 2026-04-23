"use client"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { options } from "@/lib/data.js"

const DateTimeFilter = ({ datequery, setDateQuery }) => {
  

  return (
    <div className="flex justify-center mt-4">
      <Combobox items={options} value={datequery} onValueChange={setDateQuery}>
        <ComboboxInput placeholder="Select a time range" />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem 
                key={item.value} 
                value={item.value}
                onSelect={() => setDateQuery(item.value)}
              >
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export default DateTimeFilter