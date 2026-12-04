# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.71`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.71](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zeframShotgun` ([image](https://www.stnewhorizons.org/pictures/zeframShotgun.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Vast crowds fill the Imperial execution grounds as subjects of the \[Root.GetName\] gather and await the spectacle of their new \[terranEmperor.GetTitle\].

One hundred dissidents are lined up upon the execution grounds, and roaring applause is heard as \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] steps up to the platform, which only gets louder as the \[terranEmperor.GetTitle\] raises an ancient weapon in their hands. Zefram Cochrane's Shotgun itself, gleaming in the light, causing many Terrans to cover their eyes due to the light.

The speech detailing the crimes of the dissidents is undergone, and as the execution squad pulls their weapons they wait for \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] to do the first honours. Raising the shotgun and cocking it for show, they point it at the first dissident, who stares valiantly into the barrel and says 'Your tyranny will end! Rise up my brothers and sisters, rise up now!'. The initial BOOM from the shotgun is quickly drowned out by the cacophony of rifle fire as the rest of the dissidents are mowed down amidst rampant cheering of all the audience.

Recordings of the execution are shown across the Empire, a reminder of the fate of those who interfere with the \[terranEmperor.GetTitle\], however amongst the downtrodden classes the final words of the dissident echo across every camp...

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"terranEmperor"*

## Options (1)

1. That could have gone better.

## Option 1 of 1: That could have gone better.

Button text key: `STH_terranempire_flavour.71.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The controller:**
      - Is the same as The root scope
    - **Any Owned Pop Group:**
      - Is enslaved
    - **Pop Amount Percentage:**
      - Percentage: more than 0.1
      - **Where:**
        - Happiness: fewer than 0.3
  - **The planet:**
    - **Carrier Event:**
      - Id: STH Terranempire Flavour.100
      - `days = 10`
      - +30

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 5 "Execute prominent rebels with Zefram Cochrane's Shotgun."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.71.md) (`STH_terranempire_flavour.71`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
