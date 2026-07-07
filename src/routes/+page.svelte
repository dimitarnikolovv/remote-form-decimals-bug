<script>
 import {exampleForm} from "$lib/form.remote"
</script>

<form
	{...exampleForm}
>
	<input
		{...exampleForm.fields.numberInput.as('number')}
		min="1"
		inputmode="decimal"
	/>
</form>
 