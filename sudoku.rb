def validate(board)
  rows = Array.new(9) { Set.new }
  cols = Array.new(9) { Set.new }
  subgrids = Array.new(9) { Set.new }

  board.each_with_index do |row, r|
    row.each_with_index do |val, c|
      next if val == 0
      
      subgrid = (r / 3) * 3 + (c / 3)
      
      return false if rows[r].include?(val) || 
                      cols[c].include?(val) || 
                      subgrids[subgrid].include?(val)
      
      rows[r].add(val)
      cols[c].add(val)
      subgrids[subgrid].add(val)
    end
  end
  true
end