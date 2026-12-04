# Corillian Remnant

- **Type:** Event
- **ID:** `STH_romulan_story.501`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.501](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Corillian Remnant (text key `STH_romulan_story.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

I am \[From.Leader.GetName\] of the \[From.GetName\]. And I know what you are, \[Root.GetSpeciesName\] devil!

You destroyed our worlds and butchered our people, and for what? Just because we defended ourselves from your expansion into our territory.

Leave us or die.

## Options (3)

1. The Corillians were exterminated...
2. Leave this system now.
3. Prepare to join the rest of your people.

## Option 1 of 3: The Corillians were exterminated...

Button text key: `STH_romulan_story.501.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Most of us, yes. But many of us were able to seek refuge elsewhere. We travelled at sublight for a generation to avoid leaving a subspace wake for you to trace, until the Fesarians found us. They gave us food and repaired our ships, before transporting us here. But you found us once again. For two hundred years we have built our homes and our fleets here. Two hundred years we have carried the burden of losing our homeworld to you...

## Option 2 of 3: Leave this system now.

Button text key: `STH_romulan_story.501.b`

### Effects

- **Response text:** This is our home. We will defend ourselves!

## Option 3 of 3: Prepare to join the rest of your people.

Button text key: `STH_romulan_story.501.c`

### Effects

- **Response text:** So it is violence once again is it? We will defend ourselves!

## Triggered By (1)

Events that fire this event:

- [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`) - via option 2 "Battlestations!"

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md)
- depth 1: [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`)
- depth 2: [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md) (`STH_romulan_story.501`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
