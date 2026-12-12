## Database First

Schemat piszę w SQL, bo wolę SQL i będzie dużo widoków i funkcji.

## Housekeeping

### Wymeldowanie zawsze tworzy zadanie sprzątania, checklista jest opcjonalna

Wymeldowanie nie może zależeć od konfiguracji sprzątania. Gość nie może czekać, bo manager nie ustawił checklisty. Sam status "brudny" też nie wystarczy, bo bez zadania pokój nie trafia na niczyją listę.

- Hotel ma szablon checklisty: punkty są kopiowane do zadania.
- Hotel nie ma szablonu: zadanie powstaje bez checklisty, manager i tak może je przydzielić.

Dlatego `housekeeping_tasks.checklist_template_id` może być `NULL`. Klucz obcy zostaje, więc podany szablon musi istnieć.

### Punkty checklisty są kopiowane do zadania

Zadanie przechowuje własną kopię punktów (`housekeeping_task_checklist_items`). Zmiana szablonu nie zmienia zadań, które już powstały. `checklist_template_id` służy tylko jako informacja, z jakiego szablonu powstało zadanie.
