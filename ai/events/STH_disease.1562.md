# Treatment discovered

- **Type:** Event
- **ID:** `STH_disease.1562`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1562](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1562)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Treatment discovered (text key `STH_disease.1562.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_medical_equipment` ([image](https://www.stnewhorizons.org/pictures/medical_equipment.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Our medical and scientific teams sent in to tackle the most recent outbreak have reported back that they have made a significant breakthrough in treating the disease. A new combination of medicines were found to be twice as effective at reducing the spread of the illness and alleviating the symptoms.

Authorities report that all traces of the virus have now been eliminated.

## Options (1)

1. Terrific News.

## Option 1 of 1: Terrific News.

Button text key: `STH_disease.1562.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Every Owned Pop Group:**
      - Remove Plagues: **yes**
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
  - Destroy Situation: This
- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: PlagueLocation
    - **The planet:**
      - Remove planet flag *"plagueLocation"*
  - **If the following is true:**
    - **Any one of:**
      - Has Special Project: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
      - Has Special Project: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
      - Has Special Project: Send Task Force to tackle Pandemic
      - Has Special Project: Send Task Force to tackle Pandemic
      - Has Special Project: Laurentian Plague outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Tanerian Plague outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Seripian Flu outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Centauran Flu outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Ynorian Pox outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Kentaran Pox outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Rhombic Paguphage outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Arxolite Corruption outbreak on \[plaguePop.Planet.GetName\]
      - Has Special Project: Manxilite Corruption outbreak on \[plaguePop.Planet.GetName\]
  - **Then do:**
    - **Abort Special Project:**
      - Type: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Send Task Force to tackle Pandemic
    - **Abort Special Project:**
      - Type: Send Task Force to tackle Pandemic
    - **Abort Special Project:**
      - Type: Laurentian Plague outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Tanerian Plague outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Seripian Flu outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Centauran Flu outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Ynorian Pox outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Kentaran Pox outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Rhombic Paguphage outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Arxolite Corruption outbreak on \[plaguePop.Planet.GetName\]
    - **Abort Special Project:**
      - Type: Manxilite Corruption outbreak on \[plaguePop.Planet.GetName\]

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
