# The Unending Cycle

- **Type:** Event
- **ID:** `STH_galactic_features.1030`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1030](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** The Unending Cycle (text key `STH_galactic_features.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayMasaka` ([image](https://www.stnewhorizons.org/pictures/darsayMasaka.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

'Do you understand pain? Death? That is all you need to know of Masaka. It is what she is.'

As Korgano wanes once again into slumber, the waxing of Masaka's influence begins anew.

**Condition** (this text is used if):

- Has active modifier **The Waxing Cycle: Korgano**

## Description variant 2 of 2

'I think... that you are beginning to tire. It is difficult brightening the sky forever.'

Korgano's waxing brings Masaka to slumber once more. The cycle can continue.

**Condition** (this text is used if):

- Has active modifier **The Waxing Cycle: Masaka**

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Korgano** OR Has valid civic: **Masaka**

## Options (2)

1. Masaka is waking.
2. Korgano is waking.

## Option 1 of 2: Masaka is waking.

Button text key: `STH_galactic_features.1030.a`

### Requires

The option can only be picked if:

- Has active modifier **The Waxing Cycle: Korgano**

### Shows if

The option is only shown if:

- Has active modifier **The Waxing Cycle: Korgano**

### Effects

- Remove modifier **"The Waxing Cycle: Korgano"**
- Apply modifier **"The Waxing Cycle: Masaka"** for -1 days

## Option 2 of 2: Korgano is waking.

Button text key: `STH_galactic_features.1030.b`

### Requires

The option can only be picked if:

- Has active modifier **The Waxing Cycle: Masaka**

### Shows if

The option is only shown if:

- Has active modifier **The Waxing Cycle: Masaka**

### Effects

- Remove modifier **"The Waxing Cycle: Masaka"**
- Apply modifier **"The Waxing Cycle: Korgano"** for -1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
