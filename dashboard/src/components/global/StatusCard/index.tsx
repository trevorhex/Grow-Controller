'use client'

import { useState } from 'react'
import { DateTime } from 'luxon'

import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Table from '@mui/material/Table'
import TBody from '@mui/material/TableBody'
import TR from '@mui/material/TableRow'
import TD from '@mui/material/TableCell'

import Card from '@/components/global/Card'
import { Flush, Stage } from '@/interfaces/Flush'

export interface StatusCardProps {
  flush: Flush
}

export default function StatusCard({ flush }: StatusCardProps) {
  const [active, setActive] = useState(!!flush.active)

  const hasBoundaries = flush.boundaries.reduce((has, b) => has || Object.values(b).some(Boolean), false)

  const formatDate = (dateString?: string | Date) => dateString
    ? DateTime.fromISO(dateString.toString().replace(' ', 'T')).toLocaleString(DateTime.DATETIME_MED)
    : '--'

  return <Card title="Status" sx={{ minWidth: '33.33%' }}>
    <Stack gap={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
        <Button
          variant="contained"
          color={active ? 'info' : 'primary'}
          onClick={() => setActive(!active)}
          disableRipple
          fullWidth
          disabled={!hasBoundaries}
        >
          {active ? 'Pause' : 'Start'}
        </Button>
        {flush.readings.length > 0 && <Button
          variant="contained"
          color="secondary"
          onClick={() => setActive(false)}
          disableRipple
          fullWidth
        >
          End
        </Button>}
      </Stack>
      <Table>
        <TBody>
          <TR>
            <TD width="50%">Status</TD>
            <TD>{active ? 'Active' : 'Inactive'}</TD>
          </TR>
          <TR>
            <TD>Stage</TD>
            <TD>{flush.stage === Stage.Pinning ? 'Pinning' : 'Fruiting'}</TD>
          </TR>
          <TR>
            <TD>Started</TD>
            <TD>{formatDate(flush.start_datetime)}</TD>
          </TR>
          <TR>
            <TD>Ended</TD>
            <TD>{formatDate(flush.end_datetime)}</TD>
          </TR>
        </TBody>
      </Table>
    </Stack>
  </Card>
}
