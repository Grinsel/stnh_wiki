# nhTest.6066

- **Type:** Event
- **ID:** `nhTest.6066`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6066](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6066)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Export Resource Income To Variable:**
    - Resource: Latinum
    - Variable: Country Sr Latinum Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_latinum_income_var\] latinum income"*
  - Clear Variable: Country Sr Latinum Income Var
  - **Export Resource Income To Variable:**
    - Resource: Water-Ice
    - Variable: Country Sr Water Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_water_income_var\] water income"*
  - Clear Variable: Country Sr Water Income Var
  - **Export Resource Income To Variable:**
    - Resource: Brizeen Nitrate
    - Variable: Country Sr Brizeen Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_brizeen_income_var\] brizeen income"*
  - Clear Variable: Country Sr Brizeen Income Var
  - **Export Resource Income To Variable:**
    - Resource: Deuterium
    - Variable: Country Sr Deuterium Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_deuterium_income_var\] deuterium income"*
  - Clear Variable: Country Sr Deuterium Income Var
  - **Export Resource Income To Variable:**
    - Resource: Luxuries
    - Variable: Country Sr Luxuries Var
  - *Log: "\[This.GetName\] \[This.country_sr_luxuries_var\] luxuries income"*
  - Clear Variable: Country Sr Luxuries Var
  - **Export Resource Income To Variable:**
    - Resource: Cordrazine
    - Variable: Country Sr Cordrazine Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_cordrazine_income_var\] cordrazine income"*
  - Clear Variable: Country Sr Cordrazine Income Var
  - **Export Resource Income To Variable:**
    - Resource: Duranium Plates
    - Variable: Country Sr Duranium Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_duranium_income_var\] duranium income"*
  - Clear Variable: Country Sr Duranium Income Var
  - **Export Resource Income To Variable:**
    - Resource: Tallonian Crystal
    - Variable: Country Sr Tallonian Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_tallonian_income_var\] tallonian income"*
  - Clear Variable: Country Sr Tallonian Income Var
  - **Export Resource Income To Variable:**
    - Resource: Kemocite
    - Variable: Country Sr Kemocite Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_kemocite_income_var\] kemocite income"*
  - Clear Variable: Country Sr Kemocite Income Var
  - **Export Resource Income To Variable:**
    - Resource: Topaline
    - Variable: Country Sr Topaline Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_topaline_income_var\] topaline income"*
  - Clear Variable: Country Sr Topaline Income Var
  - **Export Resource Income To Variable:**
    - Resource: Magnesite
    - Variable: Country Sr Magnesite Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_magnesite_income_var\] magnesite income"*
  - Clear Variable: Country Sr Magnesite Income Var
  - **Export Resource Income To Variable:**
    - Resource: Omega Molecule
    - Variable: Country Sr Boronite Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_boronite_income_var\] boronite income"*
  - Clear Variable: Country Sr Boronite Income Var
  - **Export Resource Income To Variable:**
    - Resource: Time Crystal
    - Variable: Country Sr Time Crystal Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_time_crystal_income_var\] time_crystal income"*
  - Clear Variable: Country Sr Time Crystal Income Var
  - **Export Resource Income To Variable:**
    - Resource: Pergium
    - Variable: Country Sr Pergium Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_pergium_income_var\] pergium income"*
  - Clear Variable: Country Sr Pergium Income Var
  - **Export Resource Income To Variable:**
    - Resource: Trellium-D
    - Variable: Country Sr Trellium Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_trellium_income_var\] trellium income"*
  - Clear Variable: Country Sr Trellium Income Var
  - **Export Resource Income To Variable:**
    - Resource: Holographic Capacity
    - Variable: Country Sr Holographic Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_holographic_income_var\] holographic income"*
  - Clear Variable: Country Sr Holographic Income Var
  - **Export Resource Income To Variable:**
    - Resource: STNH
    - Variable: Country Sr New Horizons Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_new_horizons_income_var\] sr_new_horizons income AI only"*
  - Clear Variable: Country Sr New Horizons Income Var
  - **Export Resource Income To Variable:**
    - Resource: Dilithium
    - Variable: Country Sr Dilithium Income Var
  - *Log: "\[This.GetName\] \[This.country_sr_dilithium_income_var\] dilithium income"*
  - Clear Variable: Country Sr Dilithium Income Var
  - **If the following is true:**
    - Country flag *"the_dominion"* is set OR Country flag *"sona_command"* is set
  - **Then do:**
    - **Export Resource Income To Variable:**
      - Resource: Ketracel White
      - Variable: Country Sr Ketracel White Income Var
    - *Log: "\[This.GetName\] \[This.country_sr_ketracel_white_income_var\] ketracel white income"*
    - Clear Variable: Country Sr Ketracel White Income Var

## Triggered By (2)

Events that fire this event:

- [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md) - via its own effects (not a specific option)
- [`nhTest.6081`](https://www.stnewhorizons.org/ai/events/nhTest.6081.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md)
- depth 1: [`nhTest.6066`](https://www.stnewhorizons.org/ai/events/nhTest.6066.md) <- **this event**
- depth 1: [`nhTest.6070`](https://www.stnewhorizons.org/ai/events/nhTest.6070.md)
- depth 2: [`nhTest.6081`](https://www.stnewhorizons.org/ai/events/nhTest.6081.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
