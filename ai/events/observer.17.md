# The Death of the Great Khan

- **Type:** Event
- **ID:** `observer.17`
- **Listed in:** [Events > observer](https://www.stnewhorizons.org/ai/events/groups/observer.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observer&selectedEvent=observer.17](https://www.stnewhorizons.org/events.html?namespace=observer&selectedEvent=observer.17)

## Properties

- **Event type:** Observer (`observer_event`)
- **Namespace:** `observer` (faction: generic, category: misc, 80 events)
- **Title:** The Death of the Great Khan (text key `marauder.510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_funeral` ([image](https://www.stnewhorizons.org/pictures/space_funeral.webp))
- **Source file:** `observer_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

Great Khan \[great_khan.GetName\] of the \[raider_khanate.GetName\] is dead! Details are scarce at this point, but intercepted communications indicate that the Great Khan was poisoned by one of \[great_khan.GetHerHis\] more ambitious warlords in an attempted coup.

With their beloved leader gone, a vicious power struggle has erupted in the \[raider_khanate.GetName\]. The Great Khan's warlords are now fighting each other over control of \[great_khan.GetHerHis\] empire. It remains to be seen who will emerge on top.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"khan_dead_poison"* is set

## Description variant 2 of 5

Great Khan \[great_khan.GetName\] of the \[raider_khanate.GetName\] is dead! According to intercepted communications, the Great Khan succumbed to Sarakellian Fever, a relatively common and often fatal disease found among \[raider_khanate.GetSpeciesNamePlural\] - a legacy of the poor living conditions on the space stations where most of them lived before the rise of the \[raider_khanate.GetName\].

**Condition** (this text is used if):

- **The source:**
  - Country flag *"khan_dead_disease"* is set

## Description variant 3 of 5

Great Khan \[great_khan.GetName\] of the \[raider_khanate.GetName\] is dead! Intercepted communications suggest that the Great Khan was violently assassinated by a special forces team in the employ of an as yet unidentified galactic power. No government has been willing to claim responsibility for this operation.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"khan_dead_assassin"* is set

## Description variant 4 of 5

Great Khan \[great_khan.GetName\] of the \[raider_khanate.GetName\] is dead! Details are vague, but intercepted transmissions have revealed that the Great Khan was murdered by an alien concubine in \[great_khan.GetHerHis\] private chambers onboard \[great_khan.GetHerHis\] flagship. The motive is unknown.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"khan_dead_concubine"* is set

## Description variant 5 of 5

The Great Khan of the \[raider_khanate.GetName\] is dead. According to intercepted transmissions, \[great_khan.GetName\] passed away naturally at some point during the last few days as a result of \[great_khan.GetHerHis\] advanced age.

It is believed that the Great Khan had appointed a designated successor, but despite this a vicious power struggle has erupted in the \[raider_khanate.GetName\]. The Great Khan's warlords are now fighting each other over control of \[great_khan.GetHerHis\] empire. It remains to be seen who will emerge on top.

**Condition** (this text is used if):

- **The source:**
  - Country flag *"khan_dead_age"* is set

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
