const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function runMigrations() {
  console.log('🚀 Starting database migrations...')
  
  try {
    // Read and execute the first migration script
    console.log('📄 Reading 001_create_tables.sql...')
    const createTablesSQL = fs.readFileSync(path.join(__dirname, 'scripts', '001_create_tables.sql'), 'utf8')
    
    console.log('⚡ Executing table creation script...')
    const { error: createTablesError } = await supabase.rpc('exec_sql', { sql: createTablesSQL })
    
    if (createTablesError) {
      console.error('❌ Error creating tables:', createTablesError)
      // Continue anyway as some errors might be expected (like "already exists")
    } else {
      console.log('✅ Tables created successfully')
    }
    
    // Read and execute the second migration script
    console.log('📄 Reading 002_create_profile_trigger.sql...')
    const createTriggerSQL = fs.readFileSync(path.join(__dirname, 'scripts', '002_create_profile_trigger.sql'), 'utf8')
    
    console.log('⚡ Executing profile trigger script...')
    const { error: createTriggerError } = await supabase.rpc('exec_sql', { sql: createTriggerSQL })
    
    if (createTriggerError) {
      console.error('❌ Error creating trigger:', createTriggerError)
    } else {
      console.log('✅ Profile trigger created successfully')
    }
    
    console.log('🎉 Database migrations completed!')
    
  } catch (error) {
    console.error('💥 Migration failed:', error)
    process.exit(1)
  }
}

// Alternative approach: Execute SQL directly
async function runMigrationsDirectly() {
  console.log('🚀 Starting database migrations (direct approach)...')
  
  try {
    // Test connection first
    console.log('🔍 Testing database connection...')
    const { data, error: testError } = await supabase.from('information_schema.tables').select('table_name').limit(1)
    
    if (testError) {
      console.error('❌ Database connection failed:', testError)
      return
    }
    
    console.log('✅ Database connection successful')
    
    // Check if tables already exist
    const { data: existingTables } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
    
    console.log('📋 Existing tables:', existingTables?.map(t => t.table_name) || [])
    
    // Read migration files
    const createTablesSQL = fs.readFileSync(path.join(__dirname, 'scripts', '001_create_tables.sql'), 'utf8')
    const createTriggerSQL = fs.readFileSync(path.join(__dirname, 'scripts', '002_create_profile_trigger.sql'), 'utf8')
    
    console.log('📄 Migration files loaded successfully')
    console.log('⚠️  Note: You may need to run these SQL scripts manually in Supabase dashboard')
    console.log('🔗 Supabase URL:', supabaseUrl)
    
  } catch (error) {
    console.error('💥 Migration check failed:', error)
  }
}

// Run the migration
runMigrationsDirectly()