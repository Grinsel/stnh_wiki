# Astute Galactic Diplomacy

- **Type:** Event
- **ID:** `envoy_events.4`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.4](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Astute Galactic Diplomacy (text key `envoy_events.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_community` ([image](https://www.stnewhorizons.org/pictures/galactic_community.webp))
- **Source file:** `envoy_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Although we are not able to count ourselves among the true superpowers of this galaxy, we have often been able to punch above our weight in galactic affairs. This is largely down to the exertions of our emissary \[event_envoy.GetName\], who ably represents our interests in the Galactic Community and commands deep respect even among those stridently opposed to all the \[Root.GetName\] stands for. As a result, even though not everyone may fear the might of our navy or long to match the depths of our coffers, they nevertheless admire the prowess of our diplomatic corps.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Although we are not able to count ourselves among the true superpowers of this galaxy, we have often been able to punch above our weight in galactic affairs. This is largely down to the exertions of our emissary \[event_envoy.GetName\], who ably represents our interests in the Galactic Community and commands deep respect even among those stridently opposed to all the \[Root.GetName\] stands for. As a result, even though not everyone may fear the might of our navy or long to match the extent of our material resources, they nevertheless admire the prowess of our diplomatic thought routines.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Description variant 3 of 3

Although we are not able to count ourselves among the true superpowers of this galaxy, we have often been able to punch above our weight in galactic affairs. This is largely down to the exertions of our emissary \[event_envoy.GetName\], who ably represents our interests in the Galactic Community and commands deep respect even among those stridently opposed to all the \[Root.GetName\] stands for. As a result, even though not everyone may fear the might of our navy or long to match the extent of our material resources, they nevertheless admire the prowess of our diplomatic thought systems.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Is not an Assimilator
- Is Infester: **no**
- **Not:** Country flag *"recent_envoy_event"* is set
- Is a Galactic Community member
- Is Part Of Galactic Council: **no**
- Galactic Community Rank: at least 5
- **For any envoy where:**
  - Leader Age: more than 60
  - **Has Envoy Task:**
    - Task: Galactic Community
  - **Not:** Leader flag *"silly_envoy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Pick a random envoy:**
  - **Where:**
    - Leader Age: more than 60
    - **Has Envoy Task:**
      - Task: Galactic Community
    - **Not:** Leader flag *"silly_envoy"* is set
  - Remember this as target *"event_envoy"*
  - Set leader flag *"silly_envoy"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Apply modifier **"Diplomatic Corps Respected"** for 3600 days

## Flags set by this event

`recent_envoy_event`, `silly_envoy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
