import { form } from '$app/server';
import { z } from 'zod';

export const exampleForm = form(
	z.object({
		numberInput: z.number().min(1),
	}),
	async (data) => {
		return {
			success: true,
			input: data.numberInput,
		};
	},
);
