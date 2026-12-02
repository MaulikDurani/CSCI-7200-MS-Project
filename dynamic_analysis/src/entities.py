"""
entities.py -- who owns a host, and is it first or third party to the site?

    E = Entities()                       # reads analysis/entities/*.json
    E.dest("https://cas.avalon.perfdrive.com/x")  -> {"type":"url","host":..., "domain":"perfdrive.com","org":"Radware","vendor":"Radware"}
    E.party("eBay", "Radware")           -> "third"

Registered domains come from tldextract using its bundled public-suffix snapshot (no network): pip install tldextract.
"""
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "analysis" / "entities"

_tld = None


def reg_domain(host):
    """'i.ebayimg.com' -> 'ebayimg.com'; an IP address or 'localhost' -> the host itself."""
    global _tld
    if not host:
        return ""
    host = host.strip(".").lower()
    if re.fullmatch(r"[\d.]+|\[[0-9a-f:]+\]", host) or "." not in host:
        return host
    if _tld is None:
        import tldextract
        _tld = tldextract.TLDExtract(suffix_list_urls=(), cache_dir=None)
    r = _tld(host)
    return (r.top_domain_under_public_suffix if hasattr(r, "top_domain_under_public_suffix") else r.registered_domain) or host


class Entities:
    def __init__(self, data_dir=DATA):
        d = Path(data_dir)
        self.owner = json.loads((d / "domain_entity.json").read_text(encoding="utf-8"))
        self.owner.update(json.loads((d / "owners_extra.json").read_text(encoding="utf-8")).get("domains", {}))
        v = json.loads((d / "fp_vendors.json").read_text(encoding="utf-8"))["domains"]
        self.vendors = {k: x["vendor"] for k, x in v.items()}
        self.vendor_lists = {k: x.get("lists", []) for k, x in v.items()}

    def org_of(self, domain):
        return self.owner.get(domain) or domain

    def dest(self, url):
        """Classify a flow destination. type: url (http/https/ws/wss), storage (localstorage:key ...), other (*, empty)."""
        u = url or ""
        sp = urlsplit(u)
        if sp.scheme in ("http", "https", "ws", "wss") and sp.hostname:
            dom = reg_domain(sp.hostname)
            return {"type": "url", "host": sp.hostname, "domain": dom, "org": self.org_of(dom), "vendor": self.vendors.get(dom, "")}
        if re.match(r"^(local|session)storage:", u, re.I) or u.lower().startswith("cookie"):
            return {"type": "storage", "host": "", "domain": "", "org": "", "vendor": ""}
        if sp.scheme in ("data", "blob", "javascript", "about"):
            return {"type": sp.scheme, "host": "", "domain": "", "org": "", "vendor": ""}
        return {"type": "other", "host": "", "domain": "", "org": "", "vendor": ""}

    @staticmethod
    def party(site_org, org):
        if not org:
            return ""
        return "first" if org == site_org else "third"
