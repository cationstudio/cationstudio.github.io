---
title: "Article Review"
# meta title
meta_title: "Article Review for YouTrack"
# meta description
description: "Give every knowledge base article in YouTrack an owner and a review date, and remind the right people before an article goes stale."
# product card and hero image
image: "/images/youtrack/apps/article-review/01-overview-light.png"
image_dark: "/images/youtrack/apps/article-review/01-overview-dark.png"
# product facts
platform: "YouTrack"
compatibility: "YouTrack 2025.3+ (Cloud and Server)"
price: "Free for up to 10 users · 30-day trial"
# set when the app is listed on JetBrains Marketplace
marketplace_url: ""
buy_url: "/youtrack/apps/article-review/buy/"
eula: "/legal/jetbrains-plugins-eula/"
weight: 2
# save as draft
draft: false

features:
  - title: "A review date on every article"
    content: "Each article shows its review status right below the title. When a review is due, a banner asks the owner to check the article."
    image: "/images/youtrack/apps/article-review/02-article-light.png"
    image_dark: "/images/youtrack/apps/article-review/02-article-dark.png"
    bulletpoints:
      - "**Mark as reviewed** or **Snooze 14 days** right from the article"
      - "Default review interval per project, own interval per article"
      - "Optionally, a published change by the owner counts as a review"
      - "Comments and drafts never reset the review date"

  - title: "Clear ownership"
    content: "Every article has an owner: a person or a group. Pick them like the assignee of an issue."
    image: "/images/youtrack/apps/article-review/03-picker-light.png"
    image_dark: "/images/youtrack/apps/article-review/03-picker-dark.png"
    bulletpoints:
      - "By default, the author owns the article"
      - "Or set a fixed person or group per project"
      - "If the author leaves, the project default takes over"
      - "Owners must be able to read the article"

  - title: "One reminder, not a flood"
    content: "Owners get one digest across all projects with every article that is due or overdue."
    image: "/images/youtrack/apps/article-review/04-digest-light.png"
    image_dark: "/images/youtrack/apps/article-review/04-digest-dark.png"
    bulletpoints:
      - "At most one mail per person every 7 days (configurable)"
      - "Group owners: every member who can read the article"
      - "In the reader's language: English or German"
      - "Sent by your YouTrack, with links to the articles"

  - title: "Everything that needs a review, in one list"
    content: "The **Article Review** page in the main menu lists the articles that are due, overdue or snoozed, like the issue list."
    image: "/images/youtrack/apps/article-review/05-preview-light.png"
    image_dark: "/images/youtrack/apps/article-review/05-preview-dark.png"
    bulletpoints:
      - "Filter by status, project, owner, title or ID"
      - "Sort, add, remove and move columns"
      - "Preview an article next to the list"
      - "Mark several articles as reviewed, snooze them or set their owner at once"
      - "Only articles the user can read"
---

## Getting started

1. **Install the app:** in YouTrack, open **Administration > Apps > Add app > Browse JetBrains Marketplace** and install **Article Review**.
2. **Enable it for your projects:** open the app, choose **Add to projects** and select the projects whose knowledge base should be reviewed.
3. **Adjust the project settings (optional):** default review interval, the "due soon" window and the default owner.

The app checks each project once a day, updates the review status of its articles and sends the digests.

**Permissions:** everyone who can read an article sees its review status. Users who can edit an article can mark it as reviewed, snooze it and change its owner and interval. Articles that are visible only to some users or groups are respected in the list, the reminders and the owner check.

## License

Article Review is free for YouTrack instances with up to 10 users. Larger instances can try it for 30 days. After that, a license key is needed, priced by the number of users.

1. In YouTrack, open **Administration > Integrations > Article Review**. The page shows your instance ID and user count.
2. Click **Buy a license**. The order page opens with both values filled in.
3. After the purchase you receive the license key by e-mail. Paste it on the same page.

The license is checked inside your YouTrack, without a license server. Without a valid license, the review status stays visible, but reminders and reviews are paused until a key is entered.

## Privacy

The app stores its data (review dates, owners, intervals and the license key) in your YouTrack. Reminders are sent by your YouTrack. The app sends nothing to cation.studio or other services.

## Support

Questions or problems? Write to <support@cation.studio>.
