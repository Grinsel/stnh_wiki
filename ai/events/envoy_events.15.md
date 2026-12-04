# A Strange Creature

- **Type:** Event
- **ID:** `envoy_events.15`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.15](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** A Strange Creature (text key `envoy_events.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_community` ([image](https://www.stnewhorizons.org/pictures/galactic_community.webp))
- **Source file:** `envoy_events.txt`

## Description

\[event_envoy.GetName\], our emissary to the Galactic Community, has been spending a disturbing amount of time tending to a strange, small mammalian creature that began following \[event_envoy.GetHerHim\] around. Presumably a domestic pet that escaped from one of the other delegations, it is undeniably cute but shows no sign of sapient thought. Although it is highly carnivorous and exhibits sharp teeth and claws, it is generally affectionate and desires plentiful physical contact in the form of petting - though its mood swings can be sudden and violent!

Although the creature has proved a distraction for \[event_envoy.GetName\]'s more serious tasks, other delegates have commented on the endearing nature of the softer, more sentimental side of the \[Root.GetSpeciesName\] psyche that has been revealed.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **Not:** Country flag *"recent_envoy_event"* is set
- Is a Galactic Community member
- Is not a Gestalt Consciousness
- **None of these:**
  - Species Portrait: Human
  - Country flag *"human_1"* is set
  - Country flag *"human_2"* is set
- **For any country where:**
  - Is a Galactic Community member
  - **Not:** Is In Federation With: Root
  - **Not:** Is Overlord To: Root
  - **None of the following:**
    - **The root scope:**
      - Is Overlord To: Prev
  - Country flag *"human_1"* is set OR Country flag *"human_2"* is set
- **For any envoy where:**
  - Is the same species as The root scope
  - **Has Envoy Task:**
    - Task: Galactic Community

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Pick a random envoy:**
  - **Where:**
    - Is the same species as The root scope
    - **Has Envoy Task:**
      - Task: Galactic Community
  - Remember this as target *"event_envoy"*

## Options (1)

1. Perfect.

## Option 1 of 1: Perfect.

Button text key: `envoy_events.15.A`

### Effects

- **For every country:**
  - **Where:**
    - Country type is **Fail text**
    - Country flag *"human_1"* is set OR Country flag *"human_2"* is set OR Is Xenophile
    - Is a Galactic Community member
  - Apply opinion modifier *"opinion_feline_affection"* towards The root scope

## Flags set by this event

`recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
