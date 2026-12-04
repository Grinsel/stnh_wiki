# The Vidiian Phage

- **Type:** Event
- **ID:** `STH_vidiian_story.10`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** The Vidiian Phage (text key `STH_vidiian_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_vidiian_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost molecular biologist on \[Root.Capital.GetName\]. I am sure you are aware that the members of the Vidiian species living within the \[Root.GetName\] suffer from a debilitating disease known as the Phage. My team and I believe we have discovered a potential avenue to cure it!

We just need more resources to proceed...

## Description variant 2 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost virologist on \[Root.Capital.GetName\]. I am sure you are aware that the members of the Vidiian species living within the \[Root.GetName\] suffer from a debilitating disease known as the Phage. My team and I believe we have discovered a potential avenue to cure it!

We just need more resources to proceed...

## Description variant 3 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost immunologist on \[Root.Capital.GetName\]. I am sure you are aware that the members of the Vidiian species living within the \[Root.GetName\] suffer from a debilitating disease known as the Phage. My team and I believe we have discovered a potential avenue to cure it!

We just need more resources to proceed...

## Description variant 4 of 4

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost geneticist on \[Root.Capital.GetName\]. I am sure you are aware that the members of the Vidiian species living within the \[Root.GetName\] suffer from a debilitating disease known as the Phage. My team and I believe we have discovered a potential avenue to cure it!

We just need more resources to proceed...

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"phageCure"* is set
- **Any Owned Pop Species:**
  - Has trait **The Phage**
- **Not:** Species class is **Humanoid**
- Is a normal country
- Is Borg Empire: **no**
- **Not:** Country flag *"phageCureResearchInProgress"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"phageCureResearchInProgress"*
- **Create a new leader:**
  - Name:
  - Class: Scientist
  - Species: Owner Species
  - Event Leader: **yes**
- **The newly created leader:**
  - Remember this as target *"phageCureScientist"*
  - Set leader flag *"phageCureScientist"*
  - Recruitable: **no**

## Options (2)

1. Very well, proceed.
2. We won't waste resources on this.

## Option 1 of 2: Very well, proceed.

Button text key: `STH_vidiian_story.10.a`

### Effects

- **Response text:** Thank you - we will do our best.
- **The capital planet:**
  - **Enable special project:**
    - Name: Phage Cure Research
    - Location: This
    - Owner: Root

## Option 2 of 2: We won't waste resources on this.

Button text key: `STH_vidiian_story.10.b`

### Effects

- **Response text:** But what if the Phage mutates and infects us!?
- ***Behind the scenes:***
  - Remove country flag *"phageCureResearchInProgress"*

## Flags set by this event

`phageCureResearchInProgress`, `phageCureScientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
