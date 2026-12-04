# Scientist has gone missing

- **Type:** Event
- **ID:** `STH_resolute.5`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.5](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Scientist has gone missing (text key `STH_resolute.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Command, this is \[resolute_admiral_leader.GetName\] I have concerning news regarding \[resolute_science_leader.GetName\].

It appears they did not take the news to delay testing their theory well and have taken it upon themselves to prove it works outside of the approval of Starfleet.

I have worked with \[resolute_science_leader.GetName\] for many years and know they have the best interests of the Federation at heart but can be naive to the risks. We have received news that \[resolute_theat_country.GetName\] raiders are in the area and would love to gain access to the research.

Permission to set course for \[resolute_destination_1.GetName\] to recover our scientist? I would like to bring the USS Resolute as I believe it's upgrades sensors will provide us with a greater chance of success.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - Remember this globally as target *"resolute_science_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_admiral_leader"* is set
  - Remember this globally as target *"resolute_admiral_leader"*
  - **If the following is true:**
    - **Not:** Has trait **Experimental Propulsion Test**
  - **Then do:**
    - Gain trait: **Experimental Propulsion Test**
- **Random Controlled Planet:**
  - **Where:**
    - Has deposit **Dilithium** OR Has deposit **Small Orbital Dilithium** OR Has deposit **Benev Selec Dilithium** OR Has deposit **Dilithium Caverns** OR Has deposit **Dilithium Caverns**
  - Set Carrier Flag: Resolute Destination 1
  - Remember this as target *"resolute_destination_1"*
- **Pick a random country:**
  - **Where:**
    - **Not:** Country flag *"major_faction"* is set
    - Country flag *"alpha_beta_empire"* is set
    - Is independent
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Country flag *"talarian_republic"* is set
    - **Modifier:**
      - `factor = 100`
      - **Opinion Level:**
        - Who: Root
        - Level: at most poor
    - **Modifier:**
      - `factor = 100`
      - Country flag *"tzenkethi_coalition"* is set
    - **Modifier:**
      - `factor = 100`
      - Country flag *"kzinti_empire"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"sth_minor_country"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"orion_free_states"* is set
  - Set country flag *"resolute_theat_country"*
  - Remember this as target *"resolute_theat_country"*

## Options (3)

1. Mission is approved.
2. You may take the Resolute.
3. We cannot risk more lives.

## Option 1 of 3: Mission is approved.

Button text key: `STH_resolute.5.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"resolute_science_leader"* is set
    - Exile leader as: resolute_science_leader_exiled
  - **Target "resolute science leader exiled":**
    - Remember this globally as target *"resolute_science_leader"*
  - **Enable special project:**
    - Name: Rescue Missing Scientist
    - Location: Event Target:Resolute Destination 1

## Option 2 of 3: You may take the Resolute.

Button text key: `STH_resolute.5.b`

### Requires

The option can only be picked if:

- **For any owned ship where:**
  - Ship flag *"legend_resolute"* is set

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"resolute_science_leader"* is set
    - Exile leader as: resolute_science_leader_exiled
  - **Target "resolute science leader exiled":**
    - Remember this globally as target *"resolute_science_leader"*
  - **Enable special project:**
    - Name: Rescue Missing Scientist
    - Location: Event Target:Resolute Destination 1

## Option 3 of 3: We cannot risk more lives.

Button text key: `STH_resolute.5.c`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"resolute_science_leader"* is set
    - Exile leader as: resolute_science_leader_exiled
  - **Target "resolute science leader exiled":**
    - Remember this globally as target *"resolute_science_leader"*
    - **Kill leader:**
      - Show Notification: **yes**
  - **Target "resolute theat country":**
    - Set global flag *"sth_super_dilithium"*
    - Set country flag *"sth_super_dilithium"*
    - **If the following is true:**
      - **Not:** Has active modifier **Super-Dilithium Drive Integration**
    - **Then do:**
      - Apply modifier **"Super-Dilithium Drive Integration"** for -1 days

### Flags set

`sth_super_dilithium`

## Triggered By (1)

Events that fire this event:

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`) - via option 2 "More time is required to reduce the costs.", option 3 "It is too costly \[resolute_science_leader.GetName\]!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md)
- depth 1: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`)
- depth 2: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`)
- depth 2: [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`)
- depth 2: [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`) <- **this event**

## Flags set by this event

`resolute_theat_country`, `sth_super_dilithium`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
