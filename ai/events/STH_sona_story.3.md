# Joint Venture within the Briar Patch

- **Type:** Event
- **ID:** `STH_sona_story.3`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Joint Venture within the Briar Patch (text key `STH_sona_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Adhar \[sona_command.GetRulerName\] of the Son'a Command. We are aware of the many struggles that you have faced since your world first emerged onto the galactic scene, many see you as a target. In essence the \[Root.GetName\] is old.

However, we have a solution, the planet Ba'ku offers hope and within its rings a metaphasic radiation that will revolutionise medical treatment.

## Options (5)

1. What does the radiation do?
2. What of the Natives?
3. What about the Prime Directive & the Ba'ku?
4. We shall engage in a joint venture.
5. We will not be working with you Adhar.

## Option 1 of 5: What does the radiation do?

Button text key: `STH_sona_story.3.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Under certain conditions, reverses the aging process of most humanoid species, thereby prolonging the life of those who are exposed to it. Metaphasic radiation also has remarkable regenerative and rejuvenative properties, increasing the metabolism and energy levels of those irradiated by it.

## Option 2 of 5: What of the Natives?

Button text key: `STH_sona_story.3.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We will ensure any operation is conducted in secret using a revolutionary duckblind set up. The Ba'ku will never know that we were there... and we could always relocate them should the need arise.

## Option 3 of 5: What about the Prime Directive & the Ba'ku?

Button text key: `STH_sona_story.3.c`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Ba'ku are not native to the planet, so your Prime Directive does not apply here. We shall endeavour to act in secrecy, but we could always relocate them if the need comes about.

## Option 4 of 5: We shall engage in a joint venture.

Button text key: `STH_sona_story.3.d`

### Effects

- **Response text:** We look forward to working with you.
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.4](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) after 3 days (random delay up to 1 days)
- **Set Closed Borders:**
  - Who: Event Target:Sona Command
  - Status: **no**
  - +600 Forced

### Triggers events

- [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)

## Option 5 of 5: We will not be working with you Adhar.

Button text key: `STH_sona_story.3.e`

### Effects

- **Response text:** A short-sighted response, from a short-sighted Empire.
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baku Homeworld
  - **The star system:**
    - **Add Claims:**
      - Who: Event Target:Sona Command
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.5](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) after 3 days (random delay up to 1 days)

### Triggers events

- [The Ba'ku mission has been rejected](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) (`STH_sona_story.5`)

## Triggered By (1)

Events that fire this event:

- [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`) - via option 1 "Yes, begin the operation."

## Triggers (2)

Events this event fires:

- [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`) - from option 4
- [The Ba'ku mission has been rejected](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) (`STH_sona_story.5`) - from option 5

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
