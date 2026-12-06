// the shared look of the triggers in the about text: the company pills and the email address

// the reading of "muted" at rest. Now the name has the muted colour.
// For the other reading (the name in the text colour, only the underline muted), make this ''.
const restColour = 'text-muted-foreground'

// a button lays out as an inline-block, so it stays plain and keeps the line height of the text
export const pillTriggerClass =
	'group cursor-pointer whitespace-nowrap outline-none'

// the pill: an inline span, so that its background and outline wrap the text like before.
// The bottom padding is larger, so that the row of dots under the name stays in the background.
// The vertical padding of an inline box does not change the line height.
export const pillClass =
	'-mx-[0.3em] rounded-full px-[0.3em] pt-[0.1em] pb-[0.2em] outline-offset-0 transition-[background-color] duration-150 ease-(--ease-out) group-focus-visible:bg-foreground/6 group-focus-visible:outline-2 group-focus-visible:outline-foreground/50 group-data-[state=open]:bg-foreground/6 group-active:bg-foreground/10 group-hover-fine:bg-foreground/6 group-hover-fine:group-active:bg-foreground/10'

// the name: muted at rest, in the text colour on hover, on focus and while open
const nameClass = `relative ${restColour} transition-[color] duration-150 ease-(--ease-out) group-focus-visible:text-foreground group-data-[state=open]:text-foreground group-hover-fine:text-foreground`

/*
  The underline of the name: a row of round dots, drawn by the site and not by
  the browser, so that it is the same in Safari and in Chrome.
  - A strip of colour under the name, with a mask of one round dot per tile.
  - The dot is 0.12em wide, a tile is 0.27em wide, so the gap is 1.25 dots.
  - "space" repeats only full tiles, from edge to edge, with equal gaps.
    The strip is wider than the name by half a gap on each side, so the first
    and the last dot are flush with the edges of the name.
  - The dot starts 0.02em under the bottom of the name box, which is under
    the descenders of p, y and j, so no dot touches a letter.
  - The strip is 0.03em taller than the dot at the top and at the bottom, and
    the dot has a fixed radius. Chrome cuts the edges of a mask to whole device
    pixels, and a dot that fills the strip then loses its bottom or its side.
  - The dots are muted at rest and take the text colour on hover and on focus.
    While open they fade out, also under the pointer.
  - With forced colours (the colour of the strip becomes the page colour) and in
    print (no backgrounds), the name has a normal underline.
*/
const dotsClass =
	'after:pointer-events-none after:absolute after:-inset-x-[0.075em] after:top-[calc(100%-0.01em)] after:h-[0.18em] after:bg-muted-foreground after:mask-[radial-gradient(circle_0.06em,#000_80%,transparent)] after:mask-size-[0.27em_100%] after:mask-repeat-space after:transition-[background-color] after:duration-150 after:ease-(--ease-out) group-focus-visible:after:bg-foreground group-data-[state=open]:after:bg-transparent! group-hover-fine:after:bg-foreground forced-colors:underline forced-colors:after:hidden print:underline print:after:hidden'

export const pillNameClass = `${nameClass} ${dotsClass}`
