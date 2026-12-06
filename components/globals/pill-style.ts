// the shared look of the triggers in the about text: the company pills and the email address

// the reading of "muted" at rest. Now the name has the muted colour.
// For the other reading (the name in the text colour, only the underline muted), make this ''.
const restColour = 'text-muted-foreground'

// a button lays out as an inline-block, so it stays plain and keeps the line height of the text
export const pillTriggerClass =
	'group cursor-pointer whitespace-nowrap outline-none'

// the pill: an inline span, so that its background and outline wrap the text like before
export const pillClass =
	'-mx-[0.3em] rounded-full px-[0.3em] py-[0.1em] outline-offset-0 transition-[background-color] duration-150 ease-(--ease-out) group-focus-visible:bg-foreground/6 group-focus-visible:outline-2 group-focus-visible:outline-foreground/50 group-data-[state=open]:bg-foreground/6 group-active:bg-foreground/10 group-hover-fine:bg-foreground/6 group-hover-fine:group-active:bg-foreground/10'

// the name: a dashed underline and muted at rest, in the text colour on hover, on focus and while open.
// While open the underline fades out, also under the pointer: the colour goes transparent, so the layout stays.
export const pillNameClass = `${restColour} underline decoration-muted-foreground decoration-dashed underline-offset-2 transition-[color,text-decoration-color] duration-150 ease-(--ease-out) group-focus-visible:text-foreground group-focus-visible:decoration-foreground group-data-[state=open]:text-foreground group-data-[state=open]:decoration-transparent! group-hover-fine:text-foreground group-hover-fine:decoration-foreground`
