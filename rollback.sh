#!/bin/bash

echo "🔄 Rolling back to last working version..."

cd /home/z/my-project

# Check if git is available
if git rev-parse --git-dir > /dev/null 2>&1; then
    echo "✅ Git available. Rolling back..."
    
    # Discard all changes
    git checkout -- src/app/page.tsx
    
    echo "✅ Rolled back src/app/page.tsx"
    
    # Show status
    git status
else
    echo "⚠️ Git not available. Please manually restore from backup."
    echo "If you have a backup of src/app/page.tsx, please restore it."
fi

echo "📝 Done. Now try accessing http://localhost:3000"
