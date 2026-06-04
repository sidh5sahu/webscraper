import os
import pandas as pd
import logging

logger = logging.getLogger(__name__)

def save_to_csv(data, filename="data/output.csv"):
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    df = pd.DataFrame(data)
    df.to_csv(filename, index=False)
    logger.info(f"Saved {len(data)} records to {filename}")
    print(f"Saved {len(data)} records to {filename}")