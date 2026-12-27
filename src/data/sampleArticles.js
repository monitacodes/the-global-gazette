// Clearly-labelled sample edition, shown only when no newsdata.io key is
// configured (or the live request fails) so the public demo is never empty.
const make = (id, category, title, description) => ({
  article_id: `sample-${id}`,
  title,
  description,
  link: 'https://newsdata.io/',
  image_url: null,
  category: [category],
  source_name: 'Gazette Sample Edition',
})

export const sampleByCategory = {
  technology: [
    make('t1','technology','Sample: Pocket Computers Learn to Whisper','A sample technology story. Add a free newsdata.io key locally and this shelf fills with live headlines instead.'),
    make('t2','technology','Sample: The Helpful Machine in the Kitchen','Sample copy showing the card layout, category tags and Read more link exactly as live articles appear.'),
    make('t3','technology','Sample: Signals Cross the Ocean in a Blink','This is placeholder editorial content for the demo, not a real news report.'),
  ],
  sports: [
    make('s1','sports','Sample: Underdogs Take the Final Inning','A sample sports story. Live scores and reports replace it when an API key is present.'),
    make('s2','sports','Sample: A Marathon Run at Sunrise','Placeholder copy in broadsheet style, keeping the front page full for visitors.'),
    make('s3','sports','Sample: The Trophy Comes Home','Sample edition story, clearly labelled in the footer of every card.'),
  ],
  business: [
    make('b1','business','Sample: Small Shops, Big Queues','A sample business story. Connect newsdata.io for the real market wire.'),
    make('b2','business','Sample: Markets Open Steady','Placeholder editorial content demonstrating the business shelf.'),
    make('b3','business','Sample: The Corner Bakery Expands','Sample edition copy, not financial advice and not a real report.'),
  ],
}

export const sampleLatest = [
  ...sampleByCategory.technology,
  ...sampleByCategory.sports,
  ...sampleByCategory.business,
]
