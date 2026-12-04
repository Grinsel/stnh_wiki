# The universal greeting when you don't like someone

- **Type:** Event
- **ID:** `STH_sona_story.26`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.26](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** The universal greeting when you don't like someone (text key `STH_sona_story.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_battle` ([image](https://www.stnewhorizons.org/pictures/baku_battle.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

As \[insurrection_fleet1.GetName\] approaches the far reaches of the Briar Patch a large fleet of Son'a battleships moves to intercept led by the Son'a leader Adhar Ru'afo.

It is clear this fleet has no intention of allowing the \[insurrection_fleet1.GetName\] to make it out of the Briar Patch alive. They will need to be defeated.

## Options (1)

1. Time to use the Briar Patch the way Br'er Rabbit did.

## Option 1 of 1: Time to use the Briar Patch the way Br'er Rabbit did.

Button text key: `STH_sona_story.26.a`

### Effects

- Set global flag *"insurrection_battle_started"*

### Flags set

`insurrection_battle_started`

## Triggered By (1)

Events that fire this event:

- [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`) - via option 1 "Destroy them!"

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)
- depth 8: [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`)
- depth 9: [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`)
- depth 10: [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`)
- depth 11: [The universal greeting when you don't like someone](https://www.stnewhorizons.org/ai/events/STH_sona_story.26.md) (`STH_sona_story.26`) <- **this event**

## Flags set by this event

`insurrection_battle_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
