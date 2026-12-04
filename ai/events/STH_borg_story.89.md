# The flight of the Phoenix

- **Type:** Event
- **ID:** `STH_borg_story.89`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.89](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.89)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The flight of the Phoenix (text key `STH_borg_story.89.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phoenix_1` ([image](https://www.stnewhorizons.org/pictures/phoenix_1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

The decision to maintain the cover story appears to have worked for now, as Zefram Cochrane sits somewhat skeptically in the pilot seat of the Warp Ship. The countdown clock starts up as the heavy blast doors open up exposing the Warp Ship to the cool sunlight of the April morning. The ignition sequence is started and the massive rockets attached to the former missile propels the Phoenix into the sky on its date with history.

## Description variant 2 of 6

As feared Cochrane did not believe the words from the Captain and fearing an attempt on his life fled the small settlement in the early hours of the morning leaving the team without the historical figure on the eve of humanities most important achievement. The Captain cannot let this interfere with the mission opting to lead the mission personally. There is no doubt the loss of Cochrane will prove a massive blow to the success of the mission, but the launch must proceed.

## Description variant 3 of 6

As feared Cochrane did not believe the words from the Commander and fearing an attempt on his life fled the small settlement in the early hours of the morning leaving the team without the historical figure on the eve of humanities most important achievement. The Commander cannot let this interfere with the mission opting to lead the mission personally. There is no doubt the loss of Cochrane will prove a massive blow to the success of the mission, but the launch must proceed.

## Description variant 4 of 6

Cochrane sits in the pilot's chair in the small cramped cockpit of the Phoenix wondering whether it was the hangover or the shock of discovering the truth about these strange folks on this 'Star Trek'. However, Cochrane knew that his life's work was invested in getting the Phoenix into space, whether it was for the sake of history as these space men claim or for his own personal advancement he could not be sure, but here he is strapped into his ship ready to launch.

## Description variant 5 of 6

It is easy to forget that many conditions of the past have been eliminated by modern medicine and whether it was the untreated conditions or the psychological traumas inflicted on the people who lived through World War III, but the truth of the undertaken was too much for Cochrane who fled the settlement overnight.

Leaving the crew with the unenviable task of completing the mission without the doctor.

## Description variant 6 of 6

With the great Zefram Cochrane dead, humanities hopes rest on the three man crew ready to take the Warp ship on its historic mission. Whilst warp field mechanics were a basic requirement for any officer graduating from the academy, there is nothing like having the understanding of a ship built by your own hands.The Phoenix a collection of assembled pieces and scavenged parts held together by the genius of Cochrane and his assistant Lily Sloane. However there is a mission to complete and the future of humanity at stake.

## Options (2)

1. Time to make history.
2. Launch the Phoenix.

## Option 1 of 2: Time to make history.

Button text key: `STH_borg_story.89.a`

### Shows if

The option is only shown if:

- Country flag *"first_contact_commander_lie_good"* is set OR Country flag *"first_contact_captain_reveal_good"* is set OR Country flag *"first_contact_commander_reveal_good"* is set
- **Not:** Country flag *"first_contact_cochrane_dead"* is set

### Effects

- Trigger event [STH_borg_story.90](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Set country flag *"first_contact_phoneix_good"*
    - **20:**
      - Set country flag *"first_contact_phoneix_bad"*

### Triggers events

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)

### Flags set

`first_contact_phoneix_bad`, `first_contact_phoneix_good`

## Option 2 of 2: Launch the Phoenix.

Button text key: `STH_borg_story.89.b`

### Effects

- Trigger event [STH_borg_story.90](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md)
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"first_contact_commander_lie_bad"* is set
  - **Then do:**
    - **Randomly choose one of:**
      - **70:**
        - Set country flag *"first_contact_phoneix_good"*
      - **30:**
        - Set country flag *"first_contact_phoneix_bad"*
  - **Otherwise:**
    - Set country flag *"first_contact_phoneix_bad"*

### Triggers events

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)

### Flags set

`first_contact_phoneix_bad`, `first_contact_phoneix_good`

## Triggered By (5)

Events that fire this event:

- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`) - via option 1 "Assimilate This!"
- [The Interplexing Beacon destroyed but ship takes damage](https://www.stnewhorizons.org/ai/events/STH_borg_story.85.md) (`STH_borg_story.85`) - via option 1 "The ship takes damage."
- [Starship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.86.md) (`STH_borg_story.86`) - via option 1 "The Phoenix is on its own."
- [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) (`STH_borg_story.87`) - via option 1 "Assimilate This!"
- [Unable to destroy the beacon](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) (`STH_borg_story.88`) - via option 1 "Retreat."

## Triggers (1)

Events this event fires:

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`) - from option 1, option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`) <- **this event**

## Flags set by this event

`first_contact_phoneix_bad`, `first_contact_phoneix_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
