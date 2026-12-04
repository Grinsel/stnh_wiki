# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.7005`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.7005](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.7005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[salvager_enclave_country.GetName\] (text key `enclave.7005.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:salvager_enclave_system`
- **Picture:** `salvagers_room` ([image](https://www.stnewhorizons.org/pictures/salvagers_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

We've been hearing rumors about the impressive \[Root.GetName\] for a while now, and we're pleased to make your acquaintance!

For a nominal contribution of credits, we of the \[salvager_enclave_country.GetName\] offer premium salvager services. From engine upgrades to scrapping fleets, whatever your needs, you can count on us!

And to ensure that we start off in your good graces, how about a small gift to show our commitment to customer service?

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"salvager_enclave_diplomacy_engaged"* is set
- Target "salvager enclave country" exists
- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal
  - Has communications with Target "salvager enclave country"
- Has researched **Battleships** OR Has researched **Advanced Starbase Construction Methods** OR Has researched **Orbital Habitats** OR Has researched **Mega-Engineering**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"salvager_enclave_diplomacy_engaged"*
- Establish Communications No Message: Event Target:Salvager Enclave Country

## Options (2)

1. We thank you for the gift.
2. A gift is only to be expected, xeno.

## Option 1 of 2: We thank you for the gift.

Button text key: `enclave.7005.a`

### Shows if

The option is only shown if:

- Is not Xenophobe

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Alloys
  - `value = 12`
  - `min = 150`
  - `max = 2000`

## Option 2 of 2: A gift is only to be expected, xeno.

Button text key: `enclave.7005.b`

### Shows if

The option is only shown if:

- Is Xenophobe

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Alloys
  - `value = 12`
  - `min = 150`
  - `max = 2000`

## Flags set by this event

`salvager_enclave_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
