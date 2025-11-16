#!/bin/bash
set -e

# The 'psql' command will use the POSTGRES_USER and POSTGRES_DB environment
# variables to connect. We use 'postgres' as the initial database
# to connect to, which always exists.
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "postgres" <<-EOSQL
    CREATE DATABASE micro_auth;
    CREATE DATABASE micro_product;
    CREATE DATABASE micro_order;
EOSQL