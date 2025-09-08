import { FieldValues } from "react-hook-form"

import PrimaryRadioGroup, {
  RadioGroupProps
} from "@components/radio_group/primary_radio_group"
import SecondaryRadioGroup from "@components/radio_group/secondary_secondary_group"

export default function RadioGroup<T extends FieldValues>(
  props: RadioGroupProps<T>
) {
  if (props.type === "secondary") {
    return <SecondaryRadioGroup {...props} />
  }

  return <PrimaryRadioGroup {...props} />
}
