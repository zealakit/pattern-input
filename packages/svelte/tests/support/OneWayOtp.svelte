<script lang="ts">
import { InputOTP } from "../../dist/index.js";

let { value, onchange }: { value: string; onchange?: (change: unknown) => void } =
  $props();
</script>

<InputOTP maxLength={4} label="Code" {value} {onchange}>
  <InputOTP.Slot index={0} />
  <InputOTP.Slot index={1} />
  <InputOTP.Slot index={2} />
  <InputOTP.Slot index={3} />
</InputOTP>
