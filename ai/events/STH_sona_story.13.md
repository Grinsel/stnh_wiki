# Insurrection

- **Type:** Event
- **ID:** `STH_sona_story.13`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Insurrection (text key `STH_sona_story.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

As \[Leader.GetName\] makes their way back to the Duckblind frantically chased by both \[Root.Owner.GetName\] scientists and Son'a operatives disrupting the peaceful setting of the Ba'ku village. Reaching the operation centre \[Leader.GetName\] is forced to make a big decision. Do they hold the scientist accountable for the attempt to forcibly remove people from their homes or allow the mission to continue?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Hold the scientist hostage.
2. The mission is more important.

## Option 1 of 2: Hold the scientist hostage.

Button text key: `STH_sona_story.13.a`

### Effects

- **The owner:**
  - Medium Fixed Unity Reward: **yes**
- **The source's source:**
  - Destroy Archaeological Site: This
- **The leader:**
  - Set leader flag *"insurrection_leader1"*
  - Remember this globally as target *"insurrection_leader1"*
- Set fleet flag *"insurrection_fleet1"*
- Set Event Locked: **yes**
- Trigger event [STH_sona_story.14](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) after 2 days

### Triggers events

- [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`)

### Flags set

`insurrection_fleet1`, `insurrection_leader1`

## Option 2 of 2: The mission is more important.

Button text key: `STH_sona_story.13.b`

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Trigger event [STH_sona_story.16](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) after 5 days
  - Apply opinion modifier *"opinion_large_boost"* towards Target "baku planet country"
- **The source's source:**
  - Destroy Archaeological Site: This

### Triggers events

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (2)

Events this event fires:

- [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`) - from option 1
- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.13.md) (`STH_sona_story.13`) <- **this event**

## Flags set by this event

`insurrection_fleet1`, `insurrection_leader1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
