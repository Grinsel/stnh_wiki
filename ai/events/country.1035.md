# country.1035.name

- **Type:** Event
- **ID:** `country.1035`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1035](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1035.name (as shown in the wiki's event list; text key `country.1035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

Greetings, \[Root.GetRulerTitle\].

\[Root.GetSpeciesName\] ships are a most welcome sight. I fear my own sudden appearance in this system may have angered the alien beings aboard the ships that now surround mine.

Any assistance in rectifying whatever faux pas I may have committed would be most appreciated. I will gladly share with you the nature of my expedition once this matter is settled.

## Trigger Conditions

The event can only fire if:

- Country flag *"scisys_4"* is set

## Options (3)

1. Why did you run?
2. Tell us more about this Window, first.
3. We will try to get you out of this mess.

## Option 1 of 3: Why did you run?

Button text key: `country.1035.a`

### Effects

- **Response text:** Run? I left. I realize you are none too pleased with my actions, \[Root.GetRulerTitle\], but I could not risk my work being mired in the petty politics of the \[Root.GetSpeciesName\] scientific community. Besides, I had some research to do in the field. Still do.
- *Dialog only - no gameplay effects*

## Option 2 of 3: Tell us more about this Window, first.

Button text key: `country.1035.b`

### Effects

- **Response text:** I would be loath to go into details at this juncture. Would not, ah, want to look the fool. Should it turn out that I am mistaken. But we may all turn out to be holograms in the end. Would it not be worth it?
- *Dialog only - no gameplay effects*

## Option 3 of 3: We will try to get you out of this mess.

Button text key: `country.1035.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1040](https://www.stnewhorizons.org/ai/events/country.1040.md)

### Triggers events

- [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)

## Triggered By (1)

Events that fire this event:

- [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
