// The charity's own programs, shown in the "Our Programs" section of the home
// page. Taken from the charity's application. Edit this list to add, change or
// remove a program; an empty list hides the section.

export type CharityProgram = {
  /** Program name shown as the card heading. */
  title: string
  /** One or two short paragraphs describing the program. */
  description: string
}

export const programs: CharityProgram[] = [
  {
    title: 'Strength and Balance Program for Older Adults',
    description:
      'A free, evidence-based strength and balance program for older adults in Laramie, Wyoming, meeting twice a week (Tuesdays and Fridays, 1:00–2:00 PM) at Altitude Fitness, with 30 to 40 regular attendees. The program has run for nearly three years (previously under a federal grant); the new nonprofit corporation continues it without federal funding.',
  },
]
