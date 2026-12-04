# TChar's Jihad

- **Type:** Event
- **ID:** `STH_federation_story.1144`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1144](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1144)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** TChar's Jihad (text key `STH_federation_story.1144.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad1` ([image](https://www.stnewhorizons.org/pictures/skorrJihad1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

News from the Kingdom of Skorr had ceased for several weeks while sensors detected subspace energy burst of phenomenal scale. What little intelligence can be gathered from the Kingdom indicates a civil war is in progress, and that while government forces have the upper hand the rebels are preparing to take their fight to the rest of the galaxy.

The Skorr prince TChar appears to be leading the rebel forces, with even a depleted force capable of inflicting terrible damage on the galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"skorr_jihad_crisis_war"*
- **Create a new species:**
  - Name: Skorr
  - Class: Avian
  - Portrait: Skorr
  - **Traits:**
    - Ideal Planet Class: Class M (Arid)
- **Create a new country:**
  - Name: TChar'S Rebellion
  - Ship Prefix: SV
  - Type: Skorr
  - Auto Delete: **no**
  - Species: Last Created Species
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 8.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - black
      - red
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
- **The newly created country:**
  - Set country flag *"tchars_rebellion"*
  - Remember this as target *"tchars_rebellion"*
  - **For every country:**
    - Establish Communications No Message: Prev
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Random Galaxy Planet:**
  - **Where:**
    - Is Inside Border: Root
  - Remember this globally as target *"jihadSpawn1"*
  - Create Skorr Fleet: **yes**
  - **The newly created fleet:**
    - Trigger event [STH_federation_story.1145](https://www.stnewhorizons.org/ai/events/STH_federation_story.1145.md)

## Options (1)

1. We must prepare.

## Option 1 of 1: We must prepare.

Button text key: `STH_federation_story.1144.a`

## Triggered By (4)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`) - via option 5 "The \[Root.GetName\] cannot interfere."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`) - via option 1 "This is a disaster!"
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md) (`STH_federation_story.1139`) - via option 1 "This is a disaster!"
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`) - via option 1 "This is a disaster!"

## Triggers (1)

Events this event fires:

- [`STH_federation_story.1145`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1145.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`) <- **this event**

## Flags set by this event

`skorr_jihad_crisis_war`, `tchars_rebellion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
