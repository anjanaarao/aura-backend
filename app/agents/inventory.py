from core.context_store import get_inventory

def run_inventory_agent(context):
    products = get_inventory()
    recommendations = []
    triggers = []

    for p in products:
        if p["is_wishlist_item"] and p["stock_level"] == "Low":
            triggers.append("wishlist_item_low_stock")

        if context.preferred_style and p["style"] != context.preferred_style:
            continue

        if p["stock_level"] != "Out":
            recommendations.append({
                "sku": p["product_id"],
                "name": p["name"],
                "price": p["price"] / 100,
                "in_stock": p["stock_level"] != "Out"
            })

    return {
        "recommendations": recommendations[:3],
        "trigger_reasons": triggers
    }
