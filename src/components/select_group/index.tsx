import { FieldValues } from "react-hook-form"

import PrimarySelectGroup, {
  SelectGroupProps
} from "@components/select_group/sub_components/primary_select_group"
import SecondarySelectGroup from "@components/select_group/sub_components/secondary_select_group"

export default function CheckBoxGroup<T extends FieldValues>(
  props: SelectGroupProps<T>
) {
  if (props.type === "secondary") {
    return <SecondarySelectGroup {...props} />
  }

  return <PrimarySelectGroup {...props} />
}
