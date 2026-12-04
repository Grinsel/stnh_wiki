# Rival Claims Before the Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.182`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.182](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.182)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Rival Claims Before the Council (text key `STH_klingon_mechanics_new.182.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

The warriors of \[From.GetName\] have brought an old grievance against \[FromFrom.GetName\] before the High Council. Blood has not yet been spilled, but champions have already begun sharpening blades in the corridors of Qo'noS.

A Chancellor may settle such matters through judgement, favour, or war. To ignore them is merely to let the Houses choose the battlefield themselves.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Is player-controlled
- The source exists
- The source's source exists
- **The source:**
  - Is Great House Country: **yes**
- **The source's source:**
  - Is Great House Country: **yes**

## Options (3)

1. Spend influence and unity to settle the rivalry. Both Houses gain loyalty, lose rivalry pressure, and are briefly discouraged from internal feuding.
2. Favour \[From.GetName\]'s claim.
3. Give both Houses a worthier enemy.

## Option 1 of 3: Spend influence and unity to settle the rivalry. Both Houses gain loyalty, lose rivalry pressure, and are briefly discouraged from internal feuding.

Button text key: `STH_klingon_mechanics_new.182.a`

**Tooltip:** *Arbitrate before the High Council.* (key `STH_klingon_mechanics_new.182.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100
- Has Unity: Amount: at least 200

### Effects

- Gain Influence -100, Unity -200
- **The source:**
  - **Remove Relation Flag:**
    - Who: Root.Fromfrom
    - Flag: HouseRivalry
  - Sth Klingon House Settle Rivalry Effect: **yes**
  - Set country flag *"klingon_forced_peace"* (720 days)
- **The source's source:**
  - **Remove Relation Flag:**
    - Who: Root.From
    - Flag: HouseRivalry
  - Sth Klingon House Settle Rivalry Effect: **yes**
  - Set country flag *"klingon_forced_peace"* (720 days)

### Flags set

`klingon_forced_peace`

## Option 2 of 3: Favour \[From.GetName\]'s claim.

Button text key: `STH_klingon_mechanics_new.182.b`

**Tooltip:** *Grant imperial favour to \[From.GetName\]. They become more loyal, but \[FromFrom.GetName\] resents the judgement.* (key `STH_klingon_mechanics_new.182.b.tooltip`)

### Effects

- **The source:**
  - Sth Klingon House Grant Imperial Favour Effect: **yes**
  - Set country flag *"klingon_forced_peace"* (720 days)
- **The source's source:**
  - Set variable *"houseDisloyalty"* = 125
  - Set country flag *"house_recent_relationship_change"* (360 days)

### Flags set

`house_recent_relationship_change`, `klingon_forced_peace`

## Option 3 of 3: Give both Houses a worthier enemy.

Button text key: `STH_klingon_mechanics_new.182.c`

**Tooltip:** *Redirect both Houses toward external glory. The Empire gains modest resources and both Houses receive a campaign bonus.* (key `STH_klingon_mechanics_new.182.c.tooltip`)

### Effects

- Gain Influence +25, Alloys +250
- **The source:**
  - Apply modifier **"External Campaign"** for 1080 days
  - Set country flag *"klingon_forced_peace"* (720 days)
  - Set variable *"houseDisloyalty"* = -50
- **The source's source:**
  - Apply modifier **"External Campaign"** for 1080 days
  - Set country flag *"klingon_forced_peace"* (720 days)
  - Set variable *"houseDisloyalty"* = -25

### Flags set

`klingon_forced_peace`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.181`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.181.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.181`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.181.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.181`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.181.md)
- depth 1: [Rival Claims Before the Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.182.md) (`STH_klingon_mechanics_new.182`) <- **this event**

## Flags set by this event

`house_recent_relationship_change`, `klingon_forced_peace`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
