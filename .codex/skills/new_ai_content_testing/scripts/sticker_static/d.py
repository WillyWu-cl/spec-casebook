import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from uiauto import Device
d=Device(os.environ.get("ADB_SERIAL","R5CX30YHZHV"))
for n in d.dump():
    if n["id"] or n["text"] or n["desc"]:
        print(n["id"], "|", n["text"][:40], "|", n["desc"][:40], n.get("bounds", (n.get("x1"),n.get("y1"),n.get("x2"),n.get("y2"))), n.get("selected",""))
