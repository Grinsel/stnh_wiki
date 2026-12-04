# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_story.1`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** The Phage (text key `STH_vidiian_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_vidiian_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost molecular biologist on \[Root.Capital.GetName\]. I appreciate you must receive a number of communications like this, but my team and I believe we have discovered one of the more promising avenues to defeat the Phage so far.

We just need more resources to proceed...

## Description variant 2 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost virologist on \[Root.Capital.GetName\]. I appreciate you must receive a number of communications like this, but my team and I believe we have discovered one of the more promising avenues to defeat the Phage so far.

We just need more resources to proceed...

## Description variant 3 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost immunologist on \[Root.Capital.GetName\]. I appreciate you must receive a number of communications like this, but my team and I believe we have discovered one of the more promising avenues to defeat the Phage so far.

We just need more resources to proceed...

## Description variant 4 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost geneticist on \[Root.Capital.GetName\]. I appreciate you must receive a number of communications like this, but my team and I believe we have discovered one of the more promising avenues to defeat the Phage so far.

We just need more resources to proceed...

## Trigger Conditions

The event can only fire if:

- Years passed: at least 10
- Species class is **Humanoid**
- **Not:** Global flag *"phageCure"* is set
- **Any Owned Pop Species:**
  - Has trait **The Phage**
- **Not:** Country flag *"phageCureResearchInProgress"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"phageCureResearchInProgress"*

## Options (2)

1. No price is too high to cure the Phage.
2. We won't waste resources on false cures.

## Option 1 of 2: No price is too high to cure the Phage.

Button text key: `STH_vidiian_story.1.a`

### Effects

- **Response text:** Thank you - we will do our best.
- **The capital planet:**
  - **Enable special project:**
    - Name: Phage Cure Research
    - Location: This
    - Owner: Root

## Option 2 of 2: We won't waste resources on false cures.

Button text key: `STH_vidiian_story.1.b`

### Effects

- **Response text:** How can we hope for a future for our race if cannot cure ourselves of this Phage!?
- ***Behind the scenes:***
  - Remove country flag *"phageCureResearchInProgress"*

## Flags set by this event

`phageCureResearchInProgress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
